import { describe, expect, it } from 'vitest';
import { openLessonIds } from '../data/curriculum';
import { completeLesson, emptyProgress, streak, totalXp } from './model';
import { lessonAfter, nextLesson, pace } from './study';
import { parseProgress } from './store';

const at = (day: number) => new Date(2026, 0, day, 12);
const finish = (...days: number[]) =>
  days.reduce((progress, day) => completeLesson(progress, `lesson-${day}`, 1, 3, at(day)), emptyProgress);

describe('completeLesson', () => {
  it('keeps the first date and the best score when a lesson is repeated', () => {
    let progress = completeLesson(emptyProgress, 'a', 3, 3, at(1));
    progress = completeLesson(progress, 'a', 1, 3, at(5));
    expect(progress.lessons.a).toEqual({ completedAt: at(1).toISOString(), correct: 3, questions: 3 });
    expect(totalXp(progress)).toBe(80);
  });
});

describe('streak', () => {
  it('counts days in a row up to today', () => expect(streak(finish(8, 9, 10), at(10))).toBe(3));
  it('survives until today is over', () => expect(streak(finish(8, 9), at(10))).toBe(2));
  it('ends after a missed day', () => expect(streak(finish(7, 8), at(10))).toBe(0));
});

describe('study order', () => {
  const [first, second] = openLessonIds;

  it('starts beginners at the first lesson', () => expect(nextLesson(emptyProgress)).toBe(first));

  it('starts students who know the basics after the foundation', () => {
    expect(nextLesson({ ...emptyProgress, career: 'frontend', answers: { start: 'basics' } })).toBe('first-html-page');
  });

  it('moves on to the following lesson', () => {
    expect(lessonAfter(completeLesson(emptyProgress, first, 3, 3), first)).toBe(second);
  });

  it('is shorter for students who skip the foundation', () => {
    const full = pace('frontend', { time: '6', start: 'zero' })!;
    const short = pace('frontend', { time: '6', start: 'basics' })!;
    expect(short.weeks).toBeLessThan(full.weeks);
  });
});

describe('parseProgress', () => {
  it.each([null, '', 'not json', 'null', '{"version":99}'])('falls back to empty for %j', (raw) => {
    expect(parseProgress(raw)).toEqual(emptyProgress);
  });
});
