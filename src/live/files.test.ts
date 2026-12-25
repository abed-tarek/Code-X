import { describe, expect, it } from 'vitest';
import { openLessonIds } from '../data/curriculum';
import { loadLesson } from '../data/lessons';
import { guardLoops, linkFiles, missingFile } from './files';

/** Runs guarded code with a tick that allows a number of rounds. */
function rounds(code: string, allowed = 100): number {
  let count = 0;
  const tick = () => {
    count += 1;
    if (count > allowed) throw new Error('Stopped');
    return true;
  };
  try {
    new Function('codexTick', guardLoops(code))(tick);
  } catch (error) {
    if ((error as Error).message !== 'Stopped') throw error;
  }
  return count;
}

describe('guardLoops', () => {
  it('stops loops that never end', () => {
    for (const code of ['while (true) {}', 'for (;;) {}', 'for (let i = 0; i < 3; i--) {}', 'do {} while (1)', 'let a = 1; while (a, a || 0) ;']) {
      expect(rounds(code), code).toBe(101);
    }
  });

  it('lets normal loops do what they did', () => {
    expect(rounds('for (let i = 0; i < 3; i++) {}')).toBe(4);
    expect(rounds('for (let i = 0, text = "(;"; i < 2 && [";"].length; i++) { while (false) {} }')).toBe(5);
  });

  it('leaves everything else alone, and keeps the lines', () => {
    for (const code of ['for (const x of [1, 2]) {}', '// while (true) {}\nconst a = "for (;;)";', 'const a = `while (${1})`;', 'while (', 'for (let i = 0; i < 3']) {
      expect(guardLoops(code)).toBe(code);
    }
    expect(guardLoops('for (\n  let i = 0;\n  i < 3;\n  i++\n) {}').split('\n')).toHaveLength(5);
  });
});

describe('files that use each other', () => {
  const names = ['app.js', 'prices.js'];

  it('are linked', () => {
    expect(linkFiles("import { a } from './prices.js';", names)).toBe("import { a } from 'codex/prices.js';");
    expect(linkFiles('import "./prices.js"; const m = await import("./prices.js");', names)).toBe("import 'codex/prices.js'; const m = await import('codex/prices.js');");
    expect(linkFiles("// from './prices.js'\nimport x from 'prices.js'; const from = './prices.js';", names)).toBe("// from './prices.js'\nimport x from 'prices.js'; const from = './prices.js';");
  });

  it('are missed when they do not exist', () => {
    const files = [{ name: 'app.js', code: "import { a } from './prices.js';\nimport { b } from './price.js';" }, { name: 'prices.js', code: '' }];
    expect(missingFile(files)).toEqual({ path: './price.js', file: 'app.js', line: 2 });
    expect(missingFile([files[1]])).toBeUndefined();
  });
});

describe('lessons with a live page', () => {
  // Whether the solutions work can only be checked in a real browser.
  it.each(openLessonIds)('%s has everything its pages need', async (id) => {
    const { blocks, exercise } = await loadLesson(id);
    for (const block of blocks) if (block.type === 'live') expect(missingFile(block.files)).toBeUndefined();
    if (exercise.type !== 'live') return;
    expect(missingFile(exercise.files)).toBeUndefined();
    expect(missingFile(exercise.solution)).toBeUndefined();
    expect(exercise.solution.map(({ name }) => name)).toEqual(exercise.files.map(({ name }) => name));
    for (const { test, again } of exercise.checks) {
      // Checks are sent to the page as text, so they can't use anything around them.
      for (const check of [test, again]) if (check) expect(String(check)).not.toMatch(/__vi_|_jsx|import\(/);
    }
  });
});
