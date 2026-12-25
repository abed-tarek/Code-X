import type { CSSProperties, ReactNode } from 'react';
import type { Lang } from '../src/i18n';

// Everything on screen is worked out from the time alone, so any frame can be
// drawn on its own and in any order.

export interface Cue {
  id: string;
  text: string;
  from: number;
  to: number;
}

export interface Timeline {
  length: number;
  cues: Cue[];
}

/** The language and the timing of one version of a video. */
export interface Version {
  lang: Lang;
  /** When the narrator starts, or stops, saying a line. */
  start: (id: string) => number;
  end: (id: string) => number;
}

export interface Moment extends Version {
  t: number;
}

export interface Sound {
  t: number;
  kind: 'pop' | 'step' | 'good' | 'bad';
}

/** Each scene slides in just before the line called `from`. */
export type SceneList = { from?: string; Scene: (m: Moment) => ReactNode }[];

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/** From 0 to 1, slowing down at the end. */
export const ease = (t: number, from: number, length = 0.5) => 1 - (1 - clamp((t - from) / length)) ** 3;
/** From 0 to 1, slow at both ends. */
export const glide = (t: number, from: number, length = 1) => {
  const x = clamp((t - from) / length);
  return x * x * x * (x * (6 * x - 15) + 10);
};
export const mix = (a: number, b: number, x: number) => a + (b - a) * x;

/** Something that rises into place, and leaves again if `until` is given. */
export function Show({ t, at, until, rise = 36, style, children }: { t: number; at: number; until?: number; rise?: number; style?: CSSProperties; children: ReactNode }) {
  const inside = ease(t, at);
  const gone = until === undefined ? 0 : ease(t, until, 0.35);
  if (inside === 0 || gone === 1) return null;
  return (
    <div style={{ opacity: inside * (1 - gone), transform: `translateY(${(1 - inside) * rise - gone * 20}px)`, ...style }}>
      {children}
    </div>
  );
}

export const pops = (m: Version, ...ids: string[]) => ids.map((id): Sound => ({ t: m.start(id), kind: 'pop' }));
