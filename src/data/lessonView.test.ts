import { describe, expect, it } from 'vitest';
import { lessonViews, partsOf } from './lessonView';

const shown = (...args: Parameters<typeof partsOf>) => {
  const { text, codex, youtube } = partsOf(...args);
  return [text && 'text', codex && 'codex', youtube && 'youtube'].filter(Boolean).join(' ');
};

describe('what a lesson shows', () => {
  it('follows the choice when the lesson has a Code-X video', () => {
    expect(lessonViews.map((view) => shown(view, true))).toEqual(['text codex youtube', 'text', 'codex', 'text codex', 'text youtube']);
  });

  it('stands in with YouTube and the written lesson when it has none', () => {
    expect(lessonViews.map((view) => shown(view, false))).toEqual(['text youtube', 'text', 'text youtube', 'text youtube', 'text youtube']);
    expect(lessonViews.filter((view) => partsOf(view, false).missing)).toEqual(['codex', 'text-codex']);
    expect(lessonViews.filter((view) => partsOf(view, true).missing)).toEqual([]);
  });
});
