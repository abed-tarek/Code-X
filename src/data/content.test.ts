import { describe, expect, it } from 'vitest';
import { careerIds, careers } from './careers';
import { findLesson, foundationStages, frontendStages, openLessonIds } from './curriculum';
import { loadLesson, writtenLessonIds } from './lessons';
import { privacy, terms } from './policies';
import { site } from './site';
import { find, run, startShell } from '../terminal/shell';
import { originals, videos } from './videos';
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
    const { exercise } = lesson;
    if (exercise.type === 'mistake') {
      for (const { code, line } of exercise.rounds) expect(code[line - 1]).toBeDefined();
    }
    if (exercise.type === 'paths') {
      for (const { from, to } of exercise.goals) {
        for (const file of [from, to]) expect(find(site, file.split('/'))).toBeTypeOf('string');
      }
    }
  });
});

describe('the videos', () => {
  it('made for Code-X have a film and a picture in each of their languages', () => {
    const files = Object.entries(originals).flatMap(([id, minutes]) => Object.keys(minutes).flatMap((lang) => [`${id}-${lang}.jpg`, `${id}-${lang}.mp4`]));
    expect(Object.keys(originals).filter((id) => !writtenLessonIds.has(id))).toEqual([]);
    expect(Object.keys(import.meta.glob('/public/videos/*')).map((path) => path.split('/').pop()).sort()).toEqual(files.sort());
  });

  it('cover every written lesson, and nothing else', () => {
    expect(Object.keys(videos).sort()).toEqual([...writtenLessonIds].sort());
  });

  it('have a possible YouTube id and are used once', () => {
    const all = Object.values(videos).flatMap(({ en, ar }) => [en, ar]);
    for (const { id, title, channel, minutes } of all) {
      expect(id).toMatch(/^[\w-]{11}$/);
      expect(title && channel).toBeTruthy();
      expect(minutes).toBeGreaterThan(0);
    }
    expect(new Set(all.map(({ id }) => id)).size).toBe(all.length);
  });
});

describe('the terminal exercise', () => {
  it('can be solved, and starts with nothing done', async () => {
    const { exercise } = await loadLesson('terminal-basics');
    if (exercise.type !== 'terminal') throw new Error('Expected a terminal exercise');
    const { goals, files } = exercise;
    let shell = startShell(files);
    expect(goals.filter((goal) => goal.test(shell, ''))).toEqual([]);
    const lines = ['cat ideas.txt', 'cd projects', 'cat ideas.txt', 'mkdir recipes', 'cd recipes', 'touch index.html', 'mv ../../photos/cake.jpg .'];
    const done = lines.map((line) => {
      ({ shell } = run(shell, line));
      return goals.findIndex((goal) => goal.test(shell, line));
    });
    // Reading the file from the wrong folder doesn't count.
    expect(done.slice(0, 4)).toEqual([-1, -1, 0, 1]);
    expect(goals.slice(1).every((goal) => goal.test(shell, ''))).toBe(true);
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
