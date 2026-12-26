import { describe, expect, it } from 'vitest';
import { openLessonIds } from '../data/curriculum';
import { loadLesson } from '../data/lessons';
import type { SourceFile } from '../live/files';
import { createChecker } from './checker';
import { library } from './library';
import { isSilenced, passesTypes } from './tests';

const checker = createChecker(library);
const app = (code: string): SourceFile[] => [{ name: 'app.ts', code }];
const passes = (files: SourceFile[], check: Parameters<typeof passesTypes>[0]) => passesTypes(check, (pieces) => checker.accepts(files, pieces));

describe('TypeScript in lessons', () => {
  it.each(openLessonIds)('%s says what the compiler says', async (id) => {
    const { blocks, exercise } = await loadLesson(id);
    for (const block of blocks) {
      if (block.type === 'typed') expect(checker.check(app(block.code)).complaints.map(({ code }) => code), block.code).toEqual(block.complaints ?? []);
      if (block.type === 'live' && block.files[0].name.match(/\.tsx?$/)) expect(checker.check(block.files).complaints).toEqual([]);
    }

    const task = exercise.type === 'typed'
      ? { starter: app(exercise.starter), solution: app(exercise.solution), checks: exercise.checks }
      : exercise.type === 'live' && exercise.files[0].name.match(/\.tsx?$/) && { starter: exercise.files, solution: exercise.solution, checks: exercise.types ?? [] };
    if (!task) return;
    expect(checker.check(task.solution).complaints).toEqual([]);
    expect(task.solution.some(({ code }) => isSilenced(code))).toBe(false);
    if (exercise.type === 'live') {
      for (const { label, files } of exercise.versions ?? []) {
        expect(files.some(({ name, code }) => exercise.solution.some((file) => file.name === name && file.code !== code)), label.en).toBe(true);
        expect(checker.check(exercise.solution.map((file) => files.find(({ name }) => name === file.name) ?? file)).complaints, label.en).toEqual([]);
      }
    }
    // Starting code in React works but does too little. So do the first tests, and
    // so does code with a mistake that types can't find.
    const works = exercise.type === 'live' && (exercise.react || exercise.tests || !exercise.types);
    if (works) expect(checker.check(task.starter).complaints).toEqual([]);
    else expect(checker.check(task.starter).complaints.length).toBeGreaterThan(0);
    for (const check of task.checks) {
      const { label, allows = [], refuses = [] } = check;
      if (refuses.length > 0) expect(allows.length, label.en).toBeGreaterThan(0);
      if (allows.length === 0) continue;
      expect(await passes(task.solution, check), label.en).toBe(true);
      expect(await passes(task.starter, check), label.en).toBe(false);
    }
  });
});
