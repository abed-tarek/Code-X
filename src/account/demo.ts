import { browserStore } from '../progress/store';
import { readSaved, writeSaved } from '../storage';
import type { Account, AccountService } from './service';

/** Stands in for real accounts in the shareable preview. Nothing leaves the
 *  browser, any email works, and passwords are thrown away. */
export function createDemoService(): AccountService {
  let account: Account | null = null;
  try {
    account = JSON.parse(readSaved('demo-account') ?? 'null') as Account | null;
  } catch {
    // Start signed out.
  }
  const watchers = new Set<(account: Account | null) => void>();
  const change = (next: Account | null) => {
    account = next;
    writeSaved('demo-account', JSON.stringify(next));
    watchers.forEach((notify) => notify(next));
  };
  const enter = (email: string, name = email.split('@')[0]) => change({ id: 'demo', email, name });

  return {
    hasGoogle: true,
    watch(onChange) {
      watchers.add(onChange);
      onChange(account);
      return () => watchers.delete(onChange);
    },
    async signUp(name, email) {
      enter(email, name);
      return 'ready';
    },
    signIn: async (email) => enter(email),
    signInWithGoogle: async () => enter('student@example.com', 'Sara'),
    signOut: async () => change(null),
    sendResetLink: async () => {},
    changePassword: async () => {},
    progressStore: () => browserStore,
  };
}
