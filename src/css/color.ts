/** Red, green and blue from 0 to 255, and how solid the color is from 0 to 1. */
export type Color = [red: number, green: number, blue: number, alpha: number];

function brightness([red, green, blue]: readonly number[]): number {
  const [r, g, b] = [red, green, blue].map((part) => {
    const share = part / 255;
    return share <= 0.04045 ? share / 12.92 : ((share + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** The contrast of two colors as WCAG defines it: from 1 for the same color to 21 for black on white. */
export function contrast(one: readonly number[], other: readonly number[]): number {
  const [dark, light] = [brightness(one), brightness(other)].sort((a, b) => a - b);
  return (light + 0.05) / (dark + 0.05);
}

export const sameColor = (one: Color, other: Color): boolean => one.every((part, i) => Math.abs(part - other[i]) < 0.02);
