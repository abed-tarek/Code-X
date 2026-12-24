import type { QuizAnswers } from '../data/quiz';
import type { CareerId } from '../data/careers';

export const XP_PER_LESSON = 50;
export const XP_PER_CORRECT_ANSWER = 10;

export interface LessonRecord {
  /** When the lesson was first finished, as an ISO date and time. */
  completedAt: string;
  correct: number;
  questions: number;
}

/** Everything the app remembers about a student. Plain JSON, so it can be
 *  stored in the browser today and in an account later. */
export interface Progress {
  version: 1;
  career: CareerId | null;
  answers: QuizAnswers | null;
  lessons: Record<string, LessonRecord>;
}

export const emptyProgress: Progress = { version: 1, career: null, answers: null, lessons: {} };

/** Keeps the first completion date and the best quiz score. */
export function completeLesson(progress: Progress, lessonId: string, correct: number, questions: number, now = new Date()): Progress {
  const before = progress.lessons[lessonId];
  return {
    ...progress,
    lessons: {
      ...progress.lessons,
      [lessonId]: {
        completedAt: before?.completedAt ?? now.toISOString(),
        correct: Math.max(before?.correct ?? 0, correct),
        questions,
      },
    },
  };
}

export function totalXp(progress: Progress): number {
  return Object.values(progress.lessons).reduce(
    (sum, record) => sum + XP_PER_LESSON + record.correct * XP_PER_CORRECT_ANSWER,
    0,
  );
}

/** The date in the student's own time zone, as YYYY-MM-DD. */
export function dayKey(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function daysBefore(date: Date, days: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() - days);
}

export function activeDays(progress: Progress): Map<string, number> {
  const days = new Map<string, number>();
  for (const record of Object.values(progress.lessons)) {
    const key = dayKey(new Date(record.completedAt));
    days.set(key, (days.get(key) ?? 0) + 1);
  }
  return days;
}

/** Days in a row with a finished lesson. Today doesn't break the streak until it is over. */
export function streak(progress: Progress, now = new Date()): number {
  const days = activeDays(progress);
  let offset = days.has(dayKey(now)) ? 0 : 1;
  let length = 0;
  while (days.has(dayKey(daysBefore(now, offset)))) {
    length++;
    offset++;
  }
  return length;
}

export function nextLessonId(progress: Progress, orderedIds: string[]): string | undefined {
  return orderedIds.find((id) => !progress.lessons[id]);
}

/** Combines two records of the same student. No lesson is lost, and where a
 *  choice differs the second one wins. */
export function mergeProgress(older: Progress, newer: Progress): Progress {
  const lessons = { ...older.lessons };
  for (const [id, record] of Object.entries(newer.lessons)) {
    const other = lessons[id];
    lessons[id] = other
      ? {
          ...record,
          completedAt: Date.parse(other.completedAt) < Date.parse(record.completedAt) ? other.completedAt : record.completedAt,
          correct: Math.max(other.correct, record.correct),
        }
      : record;
  }
  return { version: 1, career: newer.career ?? older.career, answers: newer.answers ?? older.answers, lessons };
}
