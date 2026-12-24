import { readSaved, removeSaved, writeSaved } from '../storage';
import { emptyProgress, mergeProgress, type LessonRecord, type Progress } from './model';
import { browserStore, cleanProgress, parseProgress, type ProgressStore } from './store';

export interface ProfileRow {
  career: string | null;
  answers: Record<string, string> | null;
}

export interface LessonRow {
  lesson_id: string;
  completed_at: string;
  correct: number;
  questions: number;
}

/** The database calls the store needs. Each one rejects when it fails. */
export interface AccountTables {
  read(): Promise<{ profile: ProfileRow | null; lessons: LessonRow[] }>;
  writeProfile(profile: ProfileRow): Promise<void>;
  writeLessons(lessons: LessonRow[]): Promise<void>;
}

const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

const toRow = ([lesson_id, record]: [string, LessonRecord]): LessonRow => ({
  lesson_id,
  completed_at: record.completedAt,
  correct: record.correct,
  questions: record.questions,
});

/**
 * Keeps progress in the student's account.
 *
 * Only what changed is written, so two devices never erase each other's
 * lessons. Anything not yet in the account is also kept in the browser, and is
 * sent the next time something saves or the app opens.
 */
export function createAccountStore(accountId: string, tables: AccountTables): ProgressStore {
  const unsavedKey = `unsaved.${accountId}`;
  let inAccount = emptyProgress;
  let latest: Progress = emptyProgress;
  let queue: Promise<void> = Promise.resolve();

  async function send(): Promise<void> {
    const target = latest;
    const lessons = Object.entries(target.lessons).filter(([id, record]) => !same(record, inAccount.lessons[id]));
    if (lessons.length > 0) {
      await tables.writeLessons(lessons.map(toRow));
      inAccount = { ...inAccount, lessons: target.lessons };
    }
    const { career, answers } = target;
    if (career !== inAccount.career || !same(answers, inAccount.answers)) {
      await tables.writeProfile({ career, answers });
      inAccount = { ...inAccount, career, answers };
    }
    // A newer change may be waiting in the queue, so only clear what was sent.
    if (latest === target) removeSaved(unsavedKey);
  }

  function save(progress: Progress): Promise<void> {
    latest = progress;
    writeSaved(unsavedKey, JSON.stringify(progress));
    const sending = queue.then(send);
    queue = sending.catch(() => {});
    return sending;
  }

  return {
    async load() {
      const { profile, lessons } = await tables.read();
      inAccount = cleanProgress({
        version: 1,
        career: profile?.career ?? null,
        answers: profile?.answers ?? null,
        lessons: Object.fromEntries(
          lessons.map((row) => [row.lesson_id, { completedAt: row.completed_at, correct: row.correct, questions: row.questions }]),
        ),
      });

      // Bring along what the student did before signing in, and what an
      // earlier visit could not send. The account's own choices win over a
      // visitor's, and unsent changes are newer than the account.
      const visitor = await browserStore.load();
      const unsaved = parseProgress(readSaved(unsavedKey));
      const merged = mergeProgress(mergeProgress(visitor, inAccount), unsaved);
      // Kept as unsent first, so closing the page now loses nothing. The app
      // saves right after loading, which sends it.
      if (!same(merged, inAccount)) writeSaved(unsavedKey, JSON.stringify(merged));
      // It belongs to this account now, not to the next person on this computer.
      removeSaved('progress');
      return merged;
    },
    save,
  };
}
