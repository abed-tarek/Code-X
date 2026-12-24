import { isCareerId } from '../data/careers';
import { readSaved, writeSaved } from '../storage';
import { emptyProgress, type Progress } from './model';

/** Where progress is kept. When accounts arrive, a second implementation that
 *  talks to the server replaces browserStore, and no page has to change. */
export interface ProgressStore {
  load(): Promise<Progress>;
  save(progress: Progress): Promise<void>;
}

export function parseProgress(raw: string | null): Progress {
  if (!raw) return emptyProgress;
  try {
    const data = JSON.parse(raw) as Partial<Progress> | null;
    if (data?.version !== 1) return emptyProgress;
    return {
      version: 1,
      career: isCareerId(data.career) ? data.career : null,
      answers: data.answers ?? null,
      lessons: data.lessons ?? {},
    };
  } catch {
    return emptyProgress;
  }
}

export const browserStore: ProgressStore = {
  load: async () => parseProgress(readSaved('progress')),
  save: async (progress) => writeSaved('progress', JSON.stringify(progress)),
};
