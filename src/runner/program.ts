/** Builds the program that runs a student's JavaScript away from the page, and
 *  describes what it reports back. The worker itself is started in run.ts. */

/** More output than this is almost always a loop that never ends. */
export const MAX_LINES = 200;

export interface Probe {
  /** The value of the expression, if it could be sent. A function can't. */
  value?: unknown;
  /** The value as the console would show it. */
  text: string;
}

export type Report = { type: 'start' } | { type: 'line'; text: string } | { type: 'flood' } | { type: 'done'; probes: (Probe | null)[] };

/** A value as the console shows it. This is also sent into frames as text, so it
 *  can't use anything from outside its own body. */
export function show(value: any, inside: any[]): string {
  if (typeof value === 'string') return inside.length ? JSON.stringify(value) : value;
  if (typeof value === 'function') return `function ${value.name}`.trim();
  if (typeof value === 'bigint') return `${value}n`;
  if (typeof value !== 'object' || value === null) return Object.is(value, -0) ? '0' : String(value);
  if (inside.includes(value)) return '(itself)';
  const path = [...inside, value];
  if (Array.isArray(value)) return `[${Array.from(value, (item) => show(item, path)).join(', ')}]`;
  if (value instanceof Error) return `${value.name}: ${value.message}`;
  if (value instanceof Date) return value.toString();
  if (value instanceof Promise) return 'Promise';
  // An element of a page, as its opening tag.
  if (value.nodeType === 1) return value.cloneNode(false).outerHTML.replace(/<\/[^>]*>$/, '');
  const parts = Object.keys(value).map((key) => `${key}: ${show(value[key], path)}`);
  return parts.length ? `{ ${parts.join(', ')} }` : '{}';
}

/** Runs first inside the worker. It is sent there as text too. */
function boot(scope: any, maxLines: number, show: (value: any, inside: any[]) => string) {
  let lines = 0;
  let quiet = false;
  const log = (...values: any[]) => {
    if (quiet || lines > maxLines) return;
    lines += 1;
    scope.postMessage(lines > maxLines ? { type: 'flood' } : { type: 'line', text: values.map((value) => show(value, [])).join(' ') });
  };
  scope.console = { log, info: log, warn: log, error: log, debug: log };

  // The questions an exercise asks about the program after it has run.
  scope.codexFinish = (questions: (() => unknown)[]) => {
    quiet = true;
    const probes = questions.map((question) => {
      try {
        const value = question();
        const plain = typeof value === 'object' && value !== null ? JSON.parse(JSON.stringify(value)) : value;
        return typeof value === 'function' ? { text: show(value, []) } : { value: plain, text: show(value, []) };
      } catch {
        return null;
      }
    });
    scope.postMessage({ type: 'done', probes });
  };
  scope.postMessage({ type: 'start' });
}

// Strict mode turns silent mistakes, such as a forgotten "let", into errors.
const prelude = `'use strict';\n(${boot})(globalThis, ${MAX_LINES}, ${show});\n`;
const linesBefore = prelude.split('\n').length - 1;

/** The probes are JavaScript expressions that may use the names in the code. */
export const buildProgram = (code: string, probes: string[] = []) =>
  `${prelude}${code}\n;codexFinish([${probes.map((probe) => `() => (${probe})`).join(', ')}]);`;

/** Turns a line of the whole program into a line of the student's code. */
export const lineInCode = (line: number, code: string) => Math.min(Math.max(line - linesBefore, 1), code.trimEnd().split('\n').length);

/** The same program, with another number where the name is created. */
export const withValue = (code: string, name: string, value: number) =>
  code.replace(new RegExp(`\\b(const|let|var)\\s+${name}\\s*=[^;\\n]*`), `$1 ${name} = ${value}`);

/** Code without its comments, for checks that look for a word such as "for". */
export const withoutComments = (code: string) => code.replace(/\/\*[\s\S]*?\*\/|\/\/.*/g, '');
