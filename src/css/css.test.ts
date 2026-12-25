import { describe, expect, it } from 'vitest';
import { openLessonIds } from '../data/curriculum';
import { loadLesson } from '../data/lessons';
import { columns, gapsInRow, seconds } from './checks';
import { contrast } from './color';
import type { Box } from './styled';

const box = (x: number, width = 100): Box => ({ x, y: 0, width, height: 10 }) as Box;

describe('looking at a styled page', () => {
  it('measures contrast as WCAG does', () => {
    expect(contrast([0, 0, 0], [255, 255, 255])).toBeCloseTo(21);
    // The best known gray that just passes on white is #767676.
    expect(contrast([118, 118, 118], [255, 255, 255])).toBeGreaterThan(4.5);
    expect(contrast([119, 119, 119], [255, 255, 255])).toBeLessThan(4.5);
  });

  it('counts columns and gaps, from either side', () => {
    expect(columns([box(0), box(110), box(220), box(0.4)])).toBe(3);
    expect(gapsInRow([box(220), box(110), box(0)])).toEqual([10, 10]);
  });

  it('reads times', () => {
    expect(seconds('0.2s, 50ms')).toBe(0.2);
    expect(seconds('')).toBe(0);
  });
});

describe('CSS exercises', () => {
  // How the solutions look can only be checked in a real browser.
  it.each(openLessonIds)('%s offers balanced code', async (id) => {
    const { blocks, exercise } = await loadLesson(id);
    const styles = blocks.flatMap((block) => (block.type === 'style' ? [block.css] : []));
    if (exercise.type === 'style') styles.push(exercise.starter, exercise.solution);
    for (const css of styles) expect(css.split('{').length).toBe(css.split('}').length);
  });
});
