import type { Seen } from '../css/styled';
import type { Act, GitScene } from '../git/scene';
import type { Files } from '../git/repo';
import type { Localized } from '../i18n';
import type { SourceFile } from '../live/files';
import type { LiveCheck, Reply } from '../live/page';
import type { Folder, Shell } from '../terminal/shell';

/** Text may use `code` and **bold**. */
export type Block =
  | { type: 'heading'; text: Localized }
  | { type: 'text'; text: Localized }
  | { type: 'list'; items: Localized<string[]> }
  | { type: 'code'; language: 'markup' | 'css' | 'javascript' | 'typescript' | 'tsx' | 'text'; code: string; caption?: Localized }
  /** JavaScript the student can change and run. */
  | { type: 'play'; code: string; caption?: Localized }
  /** TypeScript the student can change, with what the compiler says about it. */
  | { type: 'typed'; code: string; caption?: Localized; /** The codes of what the compiler says at first. The tests compare them. */ complaints?: number[] }
  /** JavaScript shown one step at a time. */
  | { type: 'trace'; code: string; steps: TraceStep[] }
  /** HTML the student can change, with the page it makes. */
  | ({ type: 'page'; code: Localized; caption?: Localized } & PageView)
  /** CSS the student can change, for a page that is given. */
  | { type: 'style'; html: Localized; css: string; caption?: Localized; sizes?: true }
  /** JavaScript the student can change, for a page that is given. */
  | ({ type: 'live'; files: SourceFile[]; caption?: Localized } & LiveSetting)
  /** A repository to try Git in, with a drawing of its history. */
  | ({ type: 'git'; caption?: Localized } & GitSetting)
  | { type: 'note'; text: Localized }
  | { type: 'figure'; figure: 'robot' | 'request' | 'tag' | 'photo' | 'byte' | 'team' | 'editor' | 'tree' | 'terminal' | 'error' | 'ask' | 'regions' | 'selectors' | 'box' | 'contrast' | 'flex' | 'grid' | 'dom' | 'waiting' };

/** The page around the student's JavaScript. */
export interface LiveSetting {
  html: Localized;
  css?: string;
  /** The files are React components in TypeScript. The first one exports the app. */
  react?: true;
  /** Files such as `price.test.ts` hold tests, which run next to the page. Without React there is no page. */
  tests?: true;
  /** Show what an accessibility checker finds on the page. */
  audit?: true;
  /** A pretend server answers `fetch`, and the student can make it fail. */
  server?: Reply[];
  /** Show what the browser remembers, with a button that loads the page again. */
  storage?: true;
}

export interface GitSetting extends GitScene {
  /** A colleague who reads the pull request and wants something changed. */
  review?: { author: string; ask: Localized; thanks: Localized; passes: (files: Files) => boolean };
}

/** What is shown next to the page itself. */
export interface PageView {
  /** The page's form can be sent, and what the server would receive is shown. */
  form?: true;
  /** What a screen reader says. */
  reader?: true;
}

export interface TraceStep {
  /** The line being run, counted from 1. */
  line: number;
  /** Names that get a value in this step. null makes a name disappear. */
  set?: Record<string, string | null>;
  /** What this step prints. */
  out?: string[];
  note: Localized;
}

export interface Question {
  text: Localized;
  options: { text: Localized; correct?: true; why: Localized }[];
}

/** Put the steps in order. The list is written in the correct order. */
export interface OrderExercise {
  type: 'order';
  task: Localized;
  steps: Localized[];
}

export type HtmlCheck = { label: Localized; test: (doc: Document) => boolean };

/** Write HTML and see it at once. Every check must pass. */
export interface HtmlExercise extends PageView {
  type: 'html';
  task: Localized;
  starter: Localized;
  checks: HtmlCheck[];
  /** One right answer. The tests make sure it passes. */
  solution: Localized;
  /** Offer the finished page as a file. */
  save?: true;
}

/** Turn eight switches on and off until every goal has been reached once. */
export interface BitsExercise {
  type: 'bits';
  task: Localized;
  goals: { label: Localized; value: number }[];
}

/** Type commands in a pretend terminal until every goal has been met once. */
export interface TerminalExercise {
  type: 'terminal';
  task: Localized;
  /** What is in the home folder at the start. */
  files: Folder;
  goals: { label: Localized; test: (shell: Shell, line: string) => boolean }[];
}

/** Use Git in the practice terminal until every goal has been met once. */
export interface GitExercise extends GitSetting {
  type: 'git';
  task: Localized;
  steps?: Localized<string[]>;
  goals: { label: Localized; test: (shell: Shell, line: string) => boolean }[];
  /** One way to get there, step by step. The tests make sure it works. */
  solution: Act[];
}

/** Write the relative path between two files of the example website. */
export interface PathsExercise {
  type: 'paths';
  task: Localized;
  goals: { from: string; to: string }[];
}

/** Read an error message and find the line that has to change. */
export interface MistakeExercise {
  type: 'mistake';
  task: Localized;
  rounds: {
    error: string;
    code: string[];
    /** The line to fix, counted from 1. */
    line: number;
    hint: Localized;
    why: Localized;
  }[];
}

/** Put every item in one of two groups. */
export interface SortExercise {
  type: 'sort';
  task: Localized;
  groups: [Localized, Localized];
  items: { text: Localized; group: 0 | 1; why: Localized }[];
  /** Said when everything is in its place. */
  right: Localized;
}

/** Answer questions out loud and compare with what a good answer has in it. */
export interface InterviewExercise {
  type: 'interview';
  task: Localized;
  questions: { ask: Localized; points: Localized<string[]>; answer: Localized }[];
}

export interface CheckedRun {
  /** What the probe gave, or undefined if it failed. */
  value: unknown;
  /** What the program printed. */
  lines: string[];
  /** The student's code without its comments. */
  code: string;
  /** What it printed with each of the exercise's other inputs. */
  others: string[][];
}

export interface CodeCheck {
  label: Localized;
  /** A JavaScript expression, worked out after the student's code has run. */
  probe?: string;
  test: (run: CheckedRun) => boolean;
}

/** Write JavaScript that passes every check. */
export interface CodeExercise {
  type: 'code';
  task: Localized;
  /** What to do at the comments `// 1`, `// 2` and so on in the starter, or the rules if there are none. */
  steps?: Localized<string[]>;
  starter: string;
  /** Run the program again with other values for one name, to see if it always works. */
  vary?: { name: string; values: number[] };
  /** One right answer, offered after a few tries. The tests make sure it passes. */
  solution: string;
  checks: CodeCheck[];
  /** Play the guessing game with the finished code. */
  game?: true;
}

/** Code that the student's types must let through, and code that they must stop. */
export interface TypeCheck {
  allows: string[];
  refuses?: string[];
}

/** Write TypeScript that passes every check, and about which the compiler has nothing to say. */
export interface TypedExercise {
  type: 'typed';
  task: Localized;
  steps?: Localized<string[]>;
  starter: string;
  solution: string;
  checks: ({ label: Localized; probe?: string; test?: CodeCheck['test'] } & Partial<TypeCheck>)[];
}

/** Write CSS for a page that is given. The checks look at the finished page. */
export interface StyleExercise {
  type: 'style';
  task: Localized;
  steps?: Localized<string[]>;
  html: Localized;
  starter: string;
  /** Widths in pixels at which the page is checked, when it has to fit several screens. */
  widths?: number[];
  checks: { label: Localized; test: (seen: Seen) => boolean }[];
  solution: string;
  /** Offer the finished page as a file. */
  save?: true;
}

/** Write JavaScript for a page that is given. Every check uses the page like a visitor. */
export interface LiveExercise extends LiveSetting {
  type: 'live';
  task: Localized;
  steps?: Localized<string[]>;
  files: SourceFile[];
  /** One right answer, with the same files. */
  solution: SourceFile[];
  checks: ({ label: Localized } & LiveCheck)[];
  /** How many tests the student has to write at least. All of them have to pass. */
  least?: number;
  /** Other versions of the files, which the student's tests have to accept or notice. */
  versions?: { label: Localized; files: SourceFile[]; passes: boolean }[];
  /** Only for TypeScript files. */
  types?: ({ label: Localized } & TypeCheck)[];
  /** Offer the finished page as a file. Only for a single JavaScript file. */
  save?: true;
}

export type Exercise = TypedExercise | GitExercise | LiveExercise | StyleExercise | CodeExercise | OrderExercise | HtmlExercise | BitsExercise | TerminalExercise | PathsExercise | MistakeExercise | SortExercise | InterviewExercise;

export interface Lesson {
  minutes: number;
  intro: Localized;
  blocks: Block[];
  exercise: Exercise;
  quiz: Question[];
  /** Free resources outside the app. */
  reading: { title: string; source: string; url: string; note: Localized }[];
}
