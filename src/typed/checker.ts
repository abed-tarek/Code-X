import ts from 'typescript';
import type { SourceFile } from '../live/files';
import { keepLines } from './lines';

// This is TypeScript’s own compiler. package.json has to stay on version 6,
// because version 7 is a native program, which can’t run in a browser.

/** Something TypeScript has to say about the code. */
export interface Complaint {
  file: string;
  /** Counted from 1. */
  line: number;
  /** Counted from 0. */
  column: number;
  length: number;
  code: number;
  message: string;
}

export interface Checked {
  complaints: Complaint[];
  /** The same files without types, line for line. */
  js: SourceFile[];
}

/** The descriptions of what the browser, the language and React offer, by path. */
export type Library = Record<string, string>;

/** Where the descriptions of the language itself are. */
export const LIB = '/lib/';

const options: ts.CompilerOptions = {
  strict: true,
  target: ts.ScriptTarget.ES2022,
  module: ts.ModuleKind.ESNext,
  moduleResolution: ts.ModuleResolutionKind.Bundler,
  // Every file is a module, so that its names are its own.
  moduleDetection: ts.ModuleDetectionKind.Force,
  jsx: ts.JsxEmit.ReactJSX,
  allowImportingTsExtensions: true,
  sourceMap: true,
  lib: ['lib.es2022.d.ts', 'lib.dom.d.ts'],
  types: [],
};

/** A longer message continues on lines of its own, from the general to the exact. */
const textOf = (message: string | ts.DiagnosticMessageChain) => ts.flattenDiagnosticMessageText(message, '\n');

export function createChecker(library: Library) {
  let files = new Map<string, { version: number; code: string }>();
  let version = 0;

  const read = (path: string) => library[path] ?? files.get(path.slice(1))?.code;
  const service = ts.createLanguageService({
    getCompilationSettings: () => options,
    getScriptFileNames: () => [...files.keys()].map((name) => `/${name}`),
    getScriptVersion: (path) => String(files.get(path.slice(1))?.version ?? 0),
    getScriptSnapshot: (path) => {
      const text = read(path);
      return text === undefined ? undefined : ts.ScriptSnapshot.fromString(text);
    },
    getCurrentDirectory: () => '/',
    getDefaultLibFileName: () => `${LIB}lib.es2022.d.ts`,
    fileExists: (path) => read(path) !== undefined,
    readFile: read,
    directoryExists: () => true,
    getDirectories: () => [],
  });

  const open = (next: SourceFile[]) => {
    files = new Map(next.map(({ name, code }) => {
      const old = files.get(name);
      return [name, old?.code === code ? old : { version: ++version, code }];
    }));
  };

  const complaintsOf = (name: string): Complaint[] =>
    [...service.getSyntacticDiagnostics(`/${name}`), ...service.getSemanticDiagnostics(`/${name}`)].map(({ start = 0, length = 0, code, messageText, file }) => {
      const { line, character } = file!.getLineAndCharacterOfPosition(start);
      return { file: name, line: line + 1, column: character, length, code, message: textOf(messageText) };
    });

  return {
    check(next: SourceFile[]): Checked {
      open(next);
      return {
        complaints: next.flatMap(({ name }) => complaintsOf(name)),
        js: next.map(({ name }) => {
          const { outputFiles } = service.getEmitOutput(`/${name}`);
          const text = (end: string) => outputFiles.find((file) => file.name.endsWith(end))?.text ?? '';
          return { name, code: keepLines(text('.js'), JSON.parse(text('.map') || '{"mappings":""}').mappings) };
        }),
      };
    },

    /** What TypeScript knows about the name at this place in the code. */
    typeAt(next: SourceFile[], name: string, position: number): string {
      open(next);
      const info = service.getQuickInfoAtPosition(`/${name}`, position);
      return ts.displayPartsToString(info?.displayParts).replace(/^\((?:local )?(var|let|const)\) /, '');
    },

    /** For each piece of code: would it be accepted at the end of the first file? */
    accepts(next: SourceFile[], pieces: string[]): boolean[] {
      const [first, ...rest] = next;
      const lines = first.code.split('\n').length;
      return pieces.map((piece) => {
        // In a block of its own, so that names can be used again.
        open([{ name: first.name, code: `${first.code}\n{ ${piece} }` }, ...rest]);
        return complaintsOf(first.name).every(({ line }) => line <= lines);
      });
    },
  };
}

export type Checker = ReturnType<typeof createChecker>;
