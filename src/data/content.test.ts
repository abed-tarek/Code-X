import { describe, expect, it } from 'vitest';
import { careerIds, careers } from './careers';
import { findLesson, foundationStages, frontendStages, openLessonIds } from './curriculum';
import { loadLesson, writtenLessonIds } from './lessons';
import { privacy, terms } from './policies';
import { quizQuestions, scoreQuiz } from './quiz';

/** Paths of every { en, ar } pair where one language is missing or empty. */
function missingTranslations(value: unknown, path: string): string[] {
  if (typeof value !== 'object' || value === null) return [];
  const entries = Object.entries(value);
  if ('en' in value || 'ar' in value) {
    const { en, ar } = value as { en?: unknown; ar?: unknown };
    const sameShape = Array.isArray(en) ? Array.isArray(ar) && en.length === ar.length : true;
    return en && ar && sameShape ? [] : [path];
  }
  return entries.flatMap(([key, child]) => missingTranslations(child, `${path}.${key}`));
}

describe('content', () => {
  it('exists in both languages', () => {
    expect(missingTranslations({ careers, frontendStages, quizQuestions, privacy, terms }, 'data')).toEqual([]);
  });

  it('uses each lesson id once', () => {
    const ids = frontendStages.flatMap((stage) => stage.lessons.map((lesson) => lesson.id));
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('gives every written lesson a place on the map', () => {
    expect([...writtenLessonIds].filter((id) => !findLesson(id))).toEqual([]);
  });

  it('starts with the shared foundation', () => {
    expect(frontendStages.slice(0, foundationStages.length)).toEqual(foundationStages);
  });

  it.each(openLessonIds)('lesson %s is complete', async (id) => {
    const lesson = await loadLesson(id);
    expect(missingTranslations(lesson, id)).toEqual([]);
    for (const question of lesson.quiz) {
      expect(question.options.filter((option) => option.correct)).toHaveLength(1);
    }
  });
});

describe('scoreQuiz', () => {
  it('can recommend every career', () => {
    for (const career of careerIds) {
      const answers = Object.fromEntries(
        quizQuestions.map((question) => {
          const weight = (option: (typeof question.options)[number]) => option.weights?.[career] ?? 0;
          return [question.id, question.options.reduce((best, option) => (weight(option) > weight(best) ? option : best)).id];
        }),
      );
      expect(scoreQuiz(answers)[0]).toEqual({ career, percent: 100 });
    }
  });
});
