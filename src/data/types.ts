import type { Localized } from '../i18n';
import type { Folder, Shell } from '../terminal/shell';

/** Text may use `code` and **bold**. */
export type Block =
  | { type: 'heading'; text: Localized }
  | { type: 'text'; text: Localized }
  | { type: 'list'; items: Localized<string[]> }
  | { type: 'code'; language: 'markup' | 'css' | 'javascript' | 'text'; code: string; caption?: Localized }
  | { type: 'note'; text: Localized }
  | { type: 'figure'; figure: 'robot' | 'request' | 'tag' | 'photo' | 'byte' | 'team' | 'editor' | 'tree' | 'terminal' | 'error' | 'ask' };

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
export interface HtmlExercise {
  type: 'html';
  task: Localized;
  starter: Localized;
  checks: HtmlCheck[];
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
}

export type Exercise = OrderExercise | HtmlExercise | BitsExercise | TerminalExercise | PathsExercise | MistakeExercise | SortExercise;

export interface Lesson {
  minutes: number;
  intro: Localized;
  blocks: Block[];
  exercise: Exercise;
  quiz: Question[];
  /** Free resources outside the app. */
  reading: { title: string; source: string; url: string; note: Localized }[];
}
