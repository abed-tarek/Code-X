import { isCareerId } from '../data/careers';
import { readSaved, writeSaved } from '../storage';
import { emptyProgress, type Progress } from './model';

/** Where progress is kept: in the browser for visitors, in the account for
 *  signed-in students. Both methods reject when the store can't be reached. */
export interface ProgressStore {
  load(): Promise<Progress>;
  save(progress: Progress): Promise<void>;
}

/** Makes a complete record from stored data that may be old or incomplete. */
export function cleanProgress(data: Partial<Omit<Progress, 'career'>> & { career?: unknown }): Progress {
  return {
    version: 1,
    career: isCareerId(data.career) ? data.career : null,
    answers: data.answers ?? null,
    lessons: data.lessons ?? {},
  };
}

export function parseProgress(raw: string | null): Progress {
  if (!raw) return emptyProgress;
  try {
    const data = JSON.parse(raw) as Partial<Progress> | null;
    if (data?.version !== 1) return emptyProgress;
    return cleanProgress(data);
  } catch {
    return emptyProgress;
  }
}

export const browserStore: ProgressStore = {
  load: async () => parseProgress(readSaved('progress')),
  save: async (progress) => writeSaved('progress', JSON.stringify(progress)),
};
