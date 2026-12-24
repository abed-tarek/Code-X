import type { ReactNode } from 'react';

// A tiny isometric drawing kit. Ground axes a (to the lower right) and b (to
// the lower left), height c (up). Light comes from the left, so left faces are
// mid-toned and right faces are in shade.

export type Tone = readonly [top: string, left: string, right: string];

export const tones = {
  coral: ['#ffab92', '#ff7d5c', '#d2512f'],
  sun: ['#ffe79a', '#ffd04d', '#dd9f22'],
  aqua: ['#a5f5e6', '#4cd9c5', '#219a8c'],
  pink: ['#ffc4da', '#ff8fb8', '#cf5c88'],
  sky: ['#b5dcff', '#73b6f5', '#3c7fc4'],
  white: ['#ffffff', '#e6f1f2', '#b3cbd1'],
  slate: ['#4f7f90', '#2f5c6d', '#1b3e4c'],
  wood: ['#e0b184', '#b9834f', '#8a5a31'],
  leaf: ['#9be58f', '#4fb872', '#2c8757'],
} satisfies Record<string, Tone>;

export type ToneName = keyof typeof tones;

const X = 0.866;
const Y = 0.5;

export const project = (a: number, b: number, c = 0): [number, number] => [(a - b) * X, (a + b) * Y - c];

const points = (...list: [number, number, number][]) =>
  list.map(([a, b, c]) => project(a, b, c).map((n) => n.toFixed(1)).join()).join(' ');

interface BoxProps {
  at: [a: number, b: number, c?: number];
  size: [w: number, d: number, h: number];
  tone: ToneName;
  /** Drawn flat on a face, with (0,0) at that face's top left corner. */
  left?: ReactNode;
  right?: ReactNode;
  top?: ReactNode;
}

export function Box({ at: [a, b, c = 0], size: [w, d, h], tone, left, right, top }: BoxProps) {
  const [light, mid, dark] = tones[tone];
  const [lx, ly] = project(a, b + d, c + h);
  const [rx, ry] = project(a + w, b + d, c + h);
  const [tx, ty] = project(a, b, c + h);
  return (
    <g>
      <polygon fill={mid} points={points([a, b + d, c + h], [a + w, b + d, c + h], [a + w, b + d, c], [a, b + d, c])} />
      <polygon fill={dark} points={points([a + w, b + d, c + h], [a + w, b, c + h], [a + w, b, c], [a + w, b + d, c])} />
      <polygon fill={light} points={points([a, b, c + h], [a + w, b, c + h], [a + w, b + d, c + h], [a, b + d, c + h])} />
      {left && <g transform={`matrix(${X} ${Y} 0 1 ${lx} ${ly})`}>{left}</g>}
      {right && <g transform={`matrix(${X} ${-Y} 0 1 ${rx} ${ry})`}>{right}</g>}
      {top && <g transform={`matrix(${X} ${Y} ${-X} ${Y} ${tx} ${ty})`}>{top}</g>}
    </g>
  );
}

/** A gabled roof whose ridge runs along the a axis. */
export function Roof({ at: [a, b, c = 0], size: [w, d, h], tone, wall = 'white' }: Omit<BoxProps, 'left' | 'right' | 'top'> & { wall?: ToneName }) {
  const e = 4;
  return (
    <g>
      <polygon fill={tones[wall][2]} points={points([a + w, b + d, c], [a + w, b, c], [a + w, b + d / 2, c + h])} />
      <polygon fill={tones[tone][2]} points={points([a + w + e, b - e, c - e], [a + w + e, b + d / 2, c + h], [a + w, b + d / 2, c + h], [a + w, b, c])} />
      <polygon fill={tones[tone][1]} points={points([a - e, b + d + e, c - e], [a + w + e, b + d + e, c - e], [a + w + e, b + d / 2, c + h], [a - e, b + d / 2, c + h])} />
      <polygon fill={tones[tone][0]} points={points([a - e, b + d / 2, c + h], [a + w + e, b + d / 2, c + h], [a + w + e, b + d / 2 + 2, c + h - 3], [a - e, b + d / 2 + 2, c + h - 3])} />
    </g>
  );
}

interface RoundProps {
  at: [a: number, b: number, c?: number];
  /** Radius at the bottom and at the top. */
  r: [bottom: number, top: number];
  h: number;
  tone: ToneName;
}

/** A cylinder, or a cone when the top radius is smaller. */
export function Round({ at: [a, b, c = 0], r: [r0, r1], h, tone }: RoundProps) {
  const [x, y] = project(a, b, c);
  const [light, mid, dark] = tones[tone];
  const k = 0.55;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path fill={mid} d={`M${-r0} 0A${r0} ${r0 * k} 0 0 0 ${r0} 0L${r1} ${-h}A${r1} ${r1 * k} 0 0 1 ${-r1} ${-h}Z`} />
      <path fill={dark} d={`M${r0 * 0.25} ${r0 * k * 0.97}A${r0} ${r0 * k} 0 0 0 ${r0} 0L${r1} ${-h}A${r1} ${r1 * k} 0 0 1 ${r1 * 0.25} ${-h + r1 * k * 0.97}Z`} />
      <ellipse fill={light} cx={0} cy={-h} rx={r1} ry={r1 * k} />
    </g>
  );
}

export function Tree({ at: [a, b, c = 0], s = 1, tone = 'leaf' }: { at: [number, number, number?]; s?: number; tone?: ToneName }) {
  const [x, y] = project(a, b, c);
  const [light, mid, dark] = tones[tone];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={3} cy={1} rx={11} ry={5} fill="#0b3b3a" opacity={0.25} />
      <rect x={-1.8} y={-10} width={3.6} height={11} fill="#8a5a31" />
      <path fill={mid} d="M0-36C8-28 12-20 12-14 12-8 6-6 0-6S-12-8-12-14C-12-20-8-28 0-36Z" />
      <path fill={dark} d="M0-36C8-28 12-20 12-14 12-8 6-6 0-6 6-12 6-24 0-36Z" />
      <path fill={light} d="M-3-27C-7-21-9-17-8-13-5-14-4-20-3-27Z" />
    </g>
  );
}
