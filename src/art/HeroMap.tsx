import { useI18n } from '../i18n';
import { Boat, Island } from './Island';
import type { LandmarkName } from './landmarks';
import { smoothPath, waveSpots, type Point } from './route';

const WIDTH = 900;
const HEIGHT = 760;

// Far islands are higher and smaller. Order matters: near ones are drawn last.
const islands: { landmark: LandmarkName; at: Point; scale: number; seed: number }[] = [
  { landmark: 'lighthouse', at: [735, 190], scale: 0.86, seed: 5 },
  { landmark: 'observatory', at: [350, 235], scale: 0.8, seed: 3 },
  { landmark: 'windmill', at: [655, 420], scale: 1.05, seed: 9 },
  { landmark: 'houses', at: [250, 480], scale: 1.12, seed: 2 },
  { landmark: 'monitor', at: [600, 660], scale: 1.25, seed: 7 },
];

export function HeroMap() {
  const { t, lang } = useI18n();
  // In Arabic the voyage runs the other way. The drawings themselves are not mirrored.
  const flip = ([x, y]: Point): Point => [lang === 'ar' ? WIDTH - x : x, y];
  const stops = islands.map((island) => flip([island.at[0], island.at[1] + 10])).reverse();
  const route = smoothPath(stops);

  return (
    <svg className="hero-map" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label={t('heroMapLabel')}>
      <g fill="none" stroke="var(--wave)" strokeWidth={3} strokeLinecap="round">
        {waveSpots(WIDTH, HEIGHT, 128).map(([x, y]) => (
          <path key={`${x}`} d={`M${x} ${y}q7-7 14 0t14 0`} />
        ))}
      </g>
      <path d={route} fill="none" stroke="var(--route)" strokeWidth={6} strokeLinecap="round" strokeDasharray="1 17" />
      {islands.map(({ landmark, at, scale, seed }) => {
        const [x, y] = flip(at);
        return (
          <g key={landmark} transform={`translate(${x} ${y}) scale(${scale})`}>
            <Island landmark={landmark} seed={seed} />
          </g>
        );
      })}
      <g className="sailing" style={{ offsetPath: `path("${smoothPath([flip([600, 730]), flip([430, 640]), flip([440, 540]), flip([455, 400]), flip([530, 300])])}")` }}>
        <Boat />
      </g>
    </svg>
  );
}
