import { createClient, isAuthError, type User } from '@supabase/supabase-js';
import type { LessonRow, ProfileRow } from '../progress/accountStore';
import { createAccountStore } from '../progress/accountStore';
import { AccountError, type Account, type AccountProblem, type AccountService } from './service';

const problems: Record<string, AccountProblem> = {
  invalid_credentials: 'wrongPassword',
  email_not_confirmed: 'notConfirmed',
  weak_password: 'weakPassword',
  same_password: 'samePassword',
  over_request_rate_limit: 'tooMany',
  over_email_send_rate_limit: 'tooMany',
  email_address_not_authorized: 'emailNotSent',
};

function check({ error }: { error: unknown }): void {
  if (!error) return;
  if (isAuthError(error)) {
    if (error.name === 'AuthRetryableFetchError') throw new AccountError('offline', error);
    throw new AccountError(problems[error.code ?? ''] ?? 'unknown', error);
  }
  throw new AccountError('unknown', error);
}

function toAccount(user: User): Account {
  const email = user.email ?? '';
  const name: unknown = user.user_metadata.name ?? user.user_metadata.full_name;
  return { id: user.id, email, name: typeof name === 'string' && name.trim() ? name.trim() : email.split('@')[0] };
}

export function createSupabaseService(url: string, key: string, hasGoogle: boolean): AccountService {
  const client = createClient(url, key);
  // Links in emails and Google both come back to this page.
  const welcome = (next = '') => `${window.location.origin}${import.meta.env.BASE_URL}welcome${next}`;

  return {
    hasGoogle,

    watch(onChange) {
      const { data } = client.auth.onAuthStateChange((_event, session) => {
        onChange(session ? toAccount(session.user) : null);
      });
      return () => data.subscription.unsubscribe();
    },

    async signUp(name, email, password) {
      const result = await client.auth.signUp({ email, password, options: { data: { name }, emailRedirectTo: welcome() } });
      check(result);
      return result.data.session ? 'ready' : 'confirm';
    },

    async signIn(email, password) {
      check(await client.auth.signInWithPassword({ email, password }));
    },

    async signInWithGoogle() {
      check(await client.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: welcome() } }));
    },

    async signOut() {
      // "local" leaves the student's other devices signed in.
      check(await client.auth.signOut({ scope: 'local' }));
    },

    async sendResetLink(email) {
      check(await client.auth.resetPasswordForEmail(email, { redirectTo: welcome('?next=password') }));
    },

    async changePassword(password) {
      check(await client.auth.updateUser({ password }));
    },

    progressStore: (account) =>
      createAccountStore(account.id, {
        async read() {
          const [profile, lessons] = await Promise.all([
            client.from('student_profiles').select('career, answers').maybeSingle<ProfileRow>().throwOnError(),
            client.from('lesson_records').select('lesson_id, completed_at, correct, questions').overrideTypes<LessonRow[]>().throwOnError(),
          ]);
          return { profile: profile.data, lessons: lessons.data ?? [] };
        },
        async writeProfile(profile) {
          await client.from('student_profiles').upsert({ user_id: account.id, ...profile }).throwOnError();
        },
        async writeLessons(lessons) {
          await client.from('lesson_records').upsert(lessons.map((row) => ({ user_id: account.id, ...row }))).throwOnError();
        },
      }),
  };
}
