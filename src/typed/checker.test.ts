import { describe, expect, it } from 'vitest';
import { createChecker } from './checker';
import { library } from './library';

const checker = createChecker(library);
const check = (code: string) => checker.check([{ name: 'app.ts', code }]);

describe('the type checker', () => {
  it('says what is wrong and where', () => {
    const { complaints } = check('const price: number = 5;\nconst name: number = "Lina";');
    expect(complaints).toMatchObject([{ file: 'app.ts', line: 2, column: 6, length: 4, code: 2322, message: "Type 'string' is not assignable to type 'number'." }]);
  });

  it('knows the language and the browser', () => {
    expect(check('[1, 2].at(-1);\nnew Map([["a", 1]]);\ndocument.querySelector("p")?.remove();\nconst r: Response = await fetch("/");\nfor (const [k] of new FormData()) k.trim();').complaints).toEqual([]);
  });

  it('removes the types and keeps the lines', () => {
    const [{ code }] = check('interface A {\n  b: number;\n}\n\nconst a: A = {\n  b: 1,\n};\n// note\ntype C = string;\nconsole.log(a.b);').js;
    const lines = code.split('\n');
    expect(lines[4]).toBe('const a = {');
    expect(lines[9]).toBe('console.log(a.b);');
    expect(code).not.toContain('interface');
  });

  it('knows the type of a name', () => {
    const code = 'const total = [1, 2].length;';
    expect(checker.typeAt([{ name: 'app.ts', code }], 'app.ts', code.indexOf('total') + 1)).toBe('const total: number');
  });

  it('tries pieces of code against the student’s types', () => {
    const files = [{ name: 'app.ts', code: 'function half(n: number) { return n / 2; }\nconst bad: string = 1;' }];
    expect(checker.accepts(files, ['half(4)', 'half("4")', 'const x: number = half(1);', 'missing()'])).toEqual([true, false, true, false]);
  });

  it('reads several files together', () => {
    const files = [
      { name: 'app.ts', code: 'import { area, type Room } from "./math.ts";\nconst room: Room = { side: "4" };\narea(room);' },
      { name: 'math.ts', code: 'export interface Room { side: number }\nexport const area = (room: Room) => room.side ** 2;' },
    ];
    const { complaints, js } = checker.check(files);
    expect(complaints).toMatchObject([{ file: 'app.ts', line: 2, code: 2322 }]);
    expect(js[0].code).toContain('from "./math.ts"');
  });
});
