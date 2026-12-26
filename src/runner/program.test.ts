import { describe, expect, it } from 'vitest';
import { openLessonIds } from '../data/curriculum';
import { loadLesson } from '../data/lessons';
import type { CodeExercise, TypedExercise } from '../data/types';
import { createChecker } from '../typed/checker';
import { library } from '../typed/library';
import { buildProgram, lineInCode, MAX_LINES, withoutComments, withValue, type Probe, type Report } from './program';

/** Runs a program here, as the worker would. */
function runHere(code: string, probes: string[] = []) {
  const reports: Report[] = [];
  const scope: any = { postMessage: (report: Report) => reports.push(report) };
  const outer = {
    log: (...values: unknown[]) => scope.console.log(...values),
  };
  new Function('globalThis', 'console', 'codexFinish', buildProgram(code, probes))(scope, outer, (questions: unknown) => scope.codexFinish(questions));
  const done = reports.find((report) => report.type === 'done');
  return {
    lines: reports.flatMap((report) => (report.type === 'line' ? [report.text] : [])),
    flood: reports.some((report) => report.type === 'flood'),
    probes: done?.type === 'done' ? done.probes : ([] as (Probe | null)[]),
  };
}

const checker = createChecker(library);
const withoutTypes = (code: string) => checker.check([{ name: 'app.ts', code }]).js[0].code;

/** The checks that run the program. Those of the types are tested next to the compiler. */
function passesTyped(exercise: TypedExercise, code: string): boolean[] {
  const { lines, probes } = runHere(withoutTypes(code), exercise.checks.map((check) => check.probe ?? 'undefined'));
  return exercise.checks.flatMap(({ test }, i) => (test ? [test({ value: probes[i]?.value, lines, code: withoutComments(code), others: [] })] : []));
}

function passes(exercise: CodeExercise, code: string): boolean[] {
  const { lines, probes } = runHere(code, exercise.checks.map((check) => check.probe ?? 'undefined'));
  const { vary } = exercise;
  const others = vary ? vary.values.map((value) => runHere(withValue(code, vary.name, value)).lines) : [];
  return exercise.checks.map((check, i) => check.test({ value: probes[i]?.value, lines, code: withoutComments(code), others }));
}

describe('running code', () => {
  it.each([
    ['"a", 1, true', 'a 1 true'],
    ['["a", 1, [undefined]]', '["a", 1, [undefined]]'],
    ['{ name: "Omar", tags: [] }', '{ name: "Omar", tags: [] }'],
    ['null, NaN, () => 1', 'null NaN function'],
    ['new Error("no")', 'Error: no'],
  ])('prints %s', (values, expected) => {
    expect(runHere(`console.log(${values})`).lines).toEqual([expected]);
  });

  it('survives an object that contains itself', () => {
    expect(runHere('const a = {}; a.me = a; console.log(a)').lines).toEqual(['{ me: (itself) }']);
  });

  it('answers questions about names in the code, quietly', () => {
    const { lines, probes } = runHere('const a = 2;\nfunction f() { console.log("hi"); return a; }', ['a', 'f()', 'missing', 'f']);
    expect(lines).toEqual([]);
    expect(probes).toEqual([{ value: 2, text: '2' }, { value: 2, text: '2' }, null, { text: 'function f' }]);
  });

  it('does not mind a comment on the last line', () => {
    expect(runHere('const a = 1; // done', ['a']).probes[0]?.value).toBe(1);
  });

  it('stops listening to endless output', () => {
    const { lines, flood } = runHere('for (let i = 0; i < 1000; i++) console.log(i)');
    expect(lines).toHaveLength(MAX_LINES);
    expect(flood).toBe(true);
  });

  it('finds the line in the student’s code', () => {
    const code = 'const a = 1;\nb;\n';
    const line = buildProgram(code).split('\n').indexOf('b;') + 1;
    expect(lineInCode(line, code)).toBe(2);
    expect(lineInCode(line + 5, code)).toBe(2);
  });

  it('tries another value without touching the rest', () => {
    expect(withValue('const age = 10;\nconst pageAge = 1;', 'age', 3)).toBe('const age = 3;\nconst pageAge = 1;');
  });
});

describe('code in lessons', () => {
  it.each(openLessonIds)('%s works as it says', async (id) => {
    const { blocks, exercise } = await loadLesson(id);
    for (const block of blocks) {
      if (block.type === 'play') expect(runHere(block.code).flood).toBe(false);
      if (block.type === 'trace') {
        expect(block.steps.flatMap((step) => step.out ?? [])).toEqual(runHere(block.code).lines);
        const last = block.code.split('\n').length;
        expect(block.steps.every((step) => step.line >= 1 && step.line <= last)).toBe(true);
      }
    }
    if (exercise.type === 'code' || exercise.type === 'typed') {
      const pass = (code: string) => (exercise.type === 'code' ? passes(exercise, code) : passesTyped(exercise, code));
      expect(pass(exercise.solution)).not.toContain(false);
      const marks = exercise.starter.match(/\/\/ \d/g) ?? [];
      // Steps without marks are the rules of the whole task.
      if (marks.length > 0) expect(exercise.steps?.en.length ?? 0).toBe(marks.length);
      let done: boolean[] = [];
      try {
        done = pass(exercise.starter);
      } catch {
        // A starter may use names that the student still has to create.
      }
      expect(done).not.toContain(true);
    }
  });
});
