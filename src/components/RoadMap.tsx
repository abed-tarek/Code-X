import { useLayoutEffect, useRef, useState } from 'react';
import { Boat, IslandPicture, islandSize } from '../art/Island';
import type { LandmarkName } from '../art/landmarks';
import { smoothPath, waveSpots, type Point } from '../art/route';
import { useI18n } from '../i18n';
import { Icon } from './Icon';

export interface MapStop {
  id: string;
  name: string;
  /** The line under the name, such as "2 of 5 done". */
  note: string;
  landmark: LandmarkName;
  done: boolean;
}

interface Region {
  name: string;
  /** The stop this region starts at. */
  from: number;
}

interface Props {
  stops: MapStop[];
  regions: Region[];
  current: number;
  selected: string | null;
  onSelect: (id: string) => void;
}

export function RoadMap({ stops, regions, current, selected, onSelect }: Props) {
  const { t, lang } = useI18n();
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useLayoutEffect(() => {
    const element = box.current;
    if (!element) return;
    const measure = () => setWidth(element.clientWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const wide = width >= 560;
  const scale = wide ? 1 : 0.72;
  const rowHeight = wide ? 186 : 172;
  const top = wide ? 170 : 130;
  const height = top + (stops.length - 1) * rowHeight + 130;

  const side = (row: number) => (row % 2 === 0 ? 0.28 : 0.72);
  const x = (share: number) => (lang === 'ar' ? 1 - share : share) * width;
  const place = (row: number): Point => [x(side(row) + (wide ? Math.sin(row * 2.1) * 0.03 : 0)), top + row * rowHeight];

  const places = stops.map((_, i) => place(i));
  const boatSide = x(side(current)) < width / 2 ? 1 : -1;

  return (
    <div ref={box} className="road-map" style={{ height }}>
      {width > 0 && (
        <>
          <svg width={width} height={height} aria-hidden="true">
            <g fill="none" stroke="var(--wave)" strokeWidth={3} strokeLinecap="round">
              {waveSpots(width, height).map(([wx, wy]) => (
                <path key={`${wx} ${wy}`} d={`M${wx} ${wy}q7-7 14 0t14 0`} />
              ))}
            </g>
            <path d={smoothPath(places)} fill="none" stroke="var(--route)" strokeWidth={6} strokeLinecap="round" strokeDasharray="1 16" />
            {current > 0 && (
              <path d={smoothPath(places.slice(0, current + 1))} fill="none" stroke="var(--accent)" strokeWidth={6} strokeLinecap="round" strokeDasharray="1 16" />
            )}
          </svg>
          {regions.map((region) => {
            const [, y] = place(region.from);
            return (
              <p key={region.name} className="region" style={{ left: x(1 - side(region.from)), top: y - 30 }}>
                {region.name}
              </p>
            );
          })}
          <ol>
            {stops.map((stop, i) => (
              <li key={stop.id} style={{ left: places[i][0], top: places[i][1] }}>
                <button
                  type="button"
                  className={stop.id === selected ? 'stop selected' : 'stop'}
                  aria-current={i === current ? 'step' : undefined}
                  aria-pressed={stop.id === selected}
                  onClick={() => onSelect(stop.id)}
                  style={{ width: islandSize.width * scale, marginTop: -islandSize.centerY * scale }}
                >
                  <IslandPicture landmark={stop.landmark} seed={i * 3 + 1} />
                  <span className="stop-label">
                    <strong>
                      {stop.done && <Icon name="check" size={18} />}
                      {stop.name}
                    </strong>
                    <small>{stop.note}</small>
                  </span>
                </button>
              </li>
            ))}
          </ol>
          <div
            className="boat"
            style={{ left: places[current][0] + boatSide * 142 * scale, top: places[current][1] + 34 * scale }}
          >
            <span>{t('youAreHere')}</span>
            <svg viewBox="-34 -50 68 66" width={72 * scale} aria-hidden="true">
              <Boat />
            </svg>
          </div>
        </>
      )}
    </div>
  );
}
