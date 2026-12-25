import { contrast, type Color } from './color';
import type { Box, Seen } from './styled';

/** Small questions that the checks of the CSS exercises share. */

export const px = (value: string): number => Number.parseFloat(value) || 0;

export const near = (one: number, other: number, by = 2): boolean => Math.abs(one - other) <= by;

export const middle = (box: Box): number => box.y + box.height / 2;

/** How many columns do the boxes stand in? */
export const columns = (boxes: Box[]): number => {
  const starts: number[] = [];
  for (const { x } of boxes) if (!starts.some((start) => near(start, x))) starts.push(x);
  return starts.length;
};

/** The smallest space between neighbors in a row, from their edges. */
export const gapsInRow = (boxes: Box[]): number[] => {
  const sorted = [...boxes].sort((a, b) => a.x - b.x);
  return sorted.slice(1).map((box, i) => box.x - (sorted[i].x + sorted[i].width));
};

const white: Color = [255, 255, 255, 1];

/** The color behind an element: its own, or else that of the first listed one that has any. */
export const behind = (...boxes: Box[]): Color => boxes.find((box) => box.paper[3] > 0.9)?.paper ?? white;

export const readable = (box: Box, ...around: Box[]): boolean => contrast(box.ink, behind(box, ...around)) >= 4.5;

/** Is there a rule for this state of these elements that changes something? */
export const reactsTo = (seen: Seen, state: string, name = ''): boolean => seen.rules.some(({ selector, style }) => selector.includes(state) && selector.includes(name) && Object.keys(style).some((property) => !property.startsWith('transition')));

export const seconds = (value: string): number => Math.max(...value.split(',').map((part) => (part.trim().endsWith('ms') ? px(part) / 1000 : px(part))));
