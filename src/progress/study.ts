import { frontendStages, foundationStages, isWritten, openLessonIds, totalHours, type Stage } from '../data/curriculum';
import type { CareerId } from '../data/careers';
import type { QuizAnswers } from '../data/quiz';
import { nextLessonId, type Progress } from './model';

/** The stages that exist today for a career. Unopened careers share the foundation. */
export const stagesFor = (career: CareerId): Stage[] => (career === 'frontend' ? frontendStages : foundationStages);

const knowsBasics = (answers: QuizAnswers | null) => answers?.start === 'basics';

/** Students who know the basics begin after the foundation, which stays open for review. */
export function studyOrder(progress: Progress): string[] {
  const stages = stagesFor(progress.career ?? 'frontend');
  const ids = (list: Stage[]) => list.flatMap((stage) => stage.lessons.map((lesson) => lesson.id)).filter(isWritten);
  if (!knowsBasics(progress.answers)) return ids(stages);
  return [...ids(stages.filter((stage) => !stage.foundation)), ...ids(stages.filter((stage) => stage.foundation))];
}

export const nextLesson = (progress: Progress): string | undefined => nextLessonId(progress, studyOrder(progress));

/** The next unfinished lesson after this one, or the first unfinished one anywhere. */
export function lessonAfter(progress: Progress, lessonId: string): string | undefined {
  const studied = studyOrder(progress);
  const order = studied.includes(lessonId) ? studied : openLessonIds;
  const rest = order.slice(order.indexOf(lessonId) + 1);
  return nextLessonId(progress, rest) ?? nextLessonId(progress, order);
}

export const doneInStage = (progress: Progress, stage: Stage): number =>
  stage.lessons.filter((lesson) => progress.lessons[lesson.id]).length;

export interface Pace {
  hoursPerWeek: number;
  weeks: number;
  months: number;
}

export function pace(career: CareerId, answers: QuizAnswers): Pace | null {
  const hoursPerWeek = Number(answers.time);
  if (!hoursPerWeek) return null;
  const stages = stagesFor(career);
  const ahead = career === 'frontend' && knowsBasics(answers) ? stages.filter((stage) => !stage.foundation) : stages;
  const weeks = totalHours(ahead) / hoursPerWeek;
  return { hoursPerWeek, weeks: Math.max(1, Math.round(weeks)), months: Math.max(1, Math.round(weeks / 4.345)) };
}
