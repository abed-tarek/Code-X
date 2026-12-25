import type { ReactNode } from 'react';
import { Landmark, type LandmarkName } from './landmarks';
import { blob } from './blob';

const RX = 104;
const RY = 58;
const DEPTH = 26;

/** Where the pieces of an island sit, for anything drawn around it. */
export const islandSize = { width: 260, height: 260, centerX: 130, centerY: 168 };

/** One island with its landmark, centered on (0,0). Use inside an <svg>. */
export const Island = ({ landmark, seed }: { landmark: LandmarkName; seed: number }) => (
  <Land seed={seed}><Landmark name={landmark} /></Land>
);

/** An island with anything on it. */
export function Land({ seed, children }: { seed: number; children: ReactNode }) {
  const land = blob(seed, RX, RY, DEPTH);
  const grass = blob(seed, RX * 0.88, RY * 0.87, 0);
  const shore = blob(seed, RX * 1.14, RY * 1.16, 0);
  const shallows = blob(seed + 0.4, RX * 1.3, RY * 1.36, 0);
  return (
    <g>
      <path d={shallows.top} transform={`translate(0 ${DEPTH - 4})`} fill="var(--shallow)" opacity={0.35} />
      <path d={shore.top} transform={`translate(0 ${DEPTH - 6})`} fill="var(--shallow)" opacity={0.7} />
      <path d={land.side} fill="#c98f5a" />
      <path d={land.foot} fill="#a06a40" />
      <path d={land.top} fill="#f4d9a0" />
      <path d={grass.top} fill="#6cc98a" />
      <path d={grass.top} fill="#8edd9b" transform="translate(-6 -4) scale(.86)" />
      {children}
    </g>
  );
}

export function IslandPicture({ landmark, seed, className }: { landmark: LandmarkName; seed: number; className?: string }) {
  const { width, height, centerX, centerY } = islandSize;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} className={className} overflow="visible" aria-hidden="true">
      <g transform={`translate(${centerX} ${centerY})`}>
        <Island landmark={landmark} seed={seed} />
      </g>
    </svg>
  );
}

/** The student's boat, sitting on (0,0). */
export function Boat() {
  return (
    <g>
      <ellipse cx={0} cy={5} rx={27} ry={7} fill="var(--shallow)" opacity={0.7} />
      <path d="M-22-6H22C20 4 14 7 8 7H-9C-15 7-20 3-22-6Z" fill="#d2512f" />
      <path d="M-22-6H22L20.5-1H-20.5Z" fill="#ff7d5c" />
      <path d="M0-6V-44" stroke="#8a5a31" strokeWidth={2.5} />
      <path d="M2-43C14-34 19-22 19-11H2Z" fill="#fff" />
      <path d="M-2-38C-10-30-14-20-14-11H-2Z" fill="#ffd04d" />
    </g>
  );
}
