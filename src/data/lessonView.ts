import type { StringKey } from '../i18n/strings';
import { readSaved, writeSaved } from '../storage';

/** What a student wants to see in a lesson. The exercise and the quiz always stay. */
export const lessonViews = ['all', 'text', 'codex', 'text-codex', 'text-youtube'] as const;
export type LessonView = (typeof lessonViews)[number];

export const viewNames: Record<LessonView, StringKey> = {
  all: 'viewAll',
  text: 'viewText',
  codex: 'viewCodex',
  'text-codex': 'viewTextCodex',
  'text-youtube': 'viewTextYoutube',
};

export const savedView = (): LessonView => lessonViews.find((view) => view === readSaved('lessonView')) ?? 'all';
export const saveView = (view: LessonView) => writeSaved('lessonView', view);

/**
 * The parts of a lesson to show. While a lesson has no Code-X video, students
 * who asked for one get the YouTube video, together with the written lesson.
 */
export function partsOf(view: LessonView, hasCodexVideo: boolean) {
  const wantsCodex = view === 'codex' || view === 'text-codex';
  const missing = wantsCodex && !hasCodexVideo;
  return {
    codex: hasCodexVideo && (wantsCodex || view === 'all'),
    youtube: view === 'all' || view === 'text-youtube' || missing,
    text: view !== 'codex' || missing,
    missing,
  };
}
