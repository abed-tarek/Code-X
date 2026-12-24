import type { ProgressStore } from '../progress/store';

export interface Account {
  id: string;
  email: string;
  name: string;
}

/** The problems a student can do something about. Everything else is "unknown". */
export type AccountProblem =
  | 'wrongPassword'
  | 'notConfirmed'
  | 'weakPassword'
  | 'samePassword'
  | 'tooMany'
  | 'emailNotSent'
  | 'offline'
  | 'unknown';

export class AccountError extends Error {
  constructor(readonly problem: AccountProblem, cause?: unknown) {
    super(problem, { cause });
  }
}

/** Everything the app needs from an account provider. Methods throw AccountError. */
export interface AccountService {
  readonly hasGoogle: boolean;
  /** Calls back with the current account at once, then on every change. Returns a way to stop. */
  watch(onChange: (account: Account | null) => void): () => void;
  /** "confirm" means the student must first open a link sent by email. */
  signUp(name: string, email: string, password: string): Promise<'ready' | 'confirm'>;
  signIn(email: string, password: string): Promise<void>;
  signInWithGoogle(): Promise<void>;
  signOut(): Promise<void>;
  sendResetLink(email: string): Promise<void>;
  changePassword(password: string): Promise<void>;
  progressStore(account: Account): ProgressStore;
}

/** The service for this build, or null when accounts are not set up. */
export async function loadAccountService(): Promise<AccountService | null> {
  if (import.meta.env.MODE === 'preview') return (await import('./demo')).createDemoService();
  const url = import.meta.env.VITE_SUPABASE_URL;
  const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;
  return (await import('./supabase')).createSupabaseService(url, key, import.meta.env.VITE_GOOGLE_SIGN_IN === 'true');
}
