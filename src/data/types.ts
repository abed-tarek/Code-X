import type { Localized } from '../i18n';

/** Text may use `code` and **bold**. */
export type Block =
  | { type: 'heading'; text: Localized }
  | { type: 'text'; text: Localized }
  | { type: 'list'; items: Localized<string[]> }
  | { type: 'code'; language: 'markup' | 'css' | 'javascript'; code: string; caption?: Localized }
  | { type: 'note'; text: Localized }
  | { type: 'figure'; figure: 'robot' | 'request' | 'tag' | 'photo' | 'byte' | 'team' };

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

export interface Lesson {
  minutes: number;
  intro: Localized;
  blocks: Block[];
  exercise: OrderExercise | HtmlExercise | BitsExercise;
  quiz: Question[];
  /** Free resources outside the app. */
  reading: { title: string; source: string; url: string; note: Localized }[];
}
