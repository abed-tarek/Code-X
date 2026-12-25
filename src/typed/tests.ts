import type { TypeCheck } from '../data/types';
import { withoutComments } from '../runner/program';

/** Did the student turn the compiler off instead of answering it? */
export function isSilenced(code: string): boolean {
  if (/@ts-(ignore|expect-error|nocheck)/.test(code)) return true;
  const words = withoutComments(code).replace(/"[^"\n]*"|'[^'\n]*'/g, '""');
  return /\bany\b|\bas\s+(?!const\b)/.test(words);
}

/** Refusing everything is not enough: what is right has to be let through. */
export async function passesTypes({ allows = [], refuses = [] }: Partial<TypeCheck>, accepts: (pieces: string[]) => Promise<boolean[]> | boolean[]): Promise<boolean> {
  if (allows.length + refuses.length === 0) return true;
  const answers = await accepts([...allows, ...refuses]);
  return answers.every((accepted, i) => accepted === i < allows.length);
}
