import '@fontsource-variable/alexandria';
import '@fontsource-variable/readex-pro';
import '@fontsource-variable/jetbrains-mono';
import '../src/styles/base.css';
import './video.css';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import { Boat } from '../src/art/Island';
import { Logo } from '../src/components/Layout';
import type { Lang } from '../src/i18n';
import { glide, type Moment, type SceneList, type Sound, type Timeline, type Version } from './kit';

declare global {
  interface Window {
    /** Draw the frame at this second. */
    seek: (t: number) => void;
    setTimeline: (lang: Lang, timeline: Timeline) => Promise<{ length: number; sounds: Sound[] }>;
  }
}

// The address says which video to show: index.html?video=what-is-a-program
const files = import.meta.glob<{ scenes: SceneList; sounds: (m: Version) => Sound[] }>('./*/scenes.tsx');
const video = await files[`./${new URLSearchParams(location.search).get('video')}/scenes.tsx`]();

const WIDTH = 1920;
const root = createRoot(document.getElementById('root')!);
let version: Version;
let timeline: Timeline;

window.setTimeline = async (lang, given) => {
  timeline = given;
  const cue = (id: string) => {
    const found = given.cues.find((one) => one.id === id);
    if (!found) throw new Error(`No line called ${id}`);
    return found;
  };
  version = { lang, start: (id) => cue(id).from, end: (id) => cue(id).to };
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  // Draw the whole video once, so that every font is loaded.
  for (let t = 0; t < given.length; t += 2) window.seek(t);
  await document.fonts.ready;
  return { length: given.length, sounds: video.sounds(version) };
};

window.seek = (t) => flushSync(() => root.render(<Film {...version} t={t} />));

/** The scenes stand side by side on one long sea, and the camera sails between them. */
function Film(m: Moment) {
  const starts = video.scenes.map(({ from }) => (from ? m.start(from) - 1 : -9));
  const place = starts.reduce((sum, start) => sum + glide(m.t, start, 1.1), 0) - 1;
  const forward = m.lang === 'ar' ? 1 : -1;
  // The title is already written large on the screen.
  const cue = timeline.cues.find(({ id, from, to }) => id !== 'title' && m.t >= from - 0.05 && m.t < to + 0.3);
  const ending = glide(m.t, timeline.length - 0.7, 0.6);

  return (
    <div className="film">
      <Sea shift={place * 420 * forward} t={m.t} />
      {video.scenes.map(({ Scene }, i) => {
        const x = (i - place) * WIDTH * -forward;
        if (Math.abs(x) >= WIDTH) return null;
        return (
          <div className="scene" key={i} style={{ transform: `translateX(${x}px)` }}>
            <Scene {...m} />
          </div>
        );
      })}
      <div className="corner"><Logo /></div>
      <svg className="trip" viewBox="0 0 400 60" style={{ transform: m.lang === 'ar' ? 'scaleX(-1)' : undefined }}>
        <path d="M10 40H390" stroke="var(--route)" strokeWidth="4" strokeLinecap="round" strokeDasharray="1 13" />
        <g transform={`translate(${10 + (380 * m.t) / timeline.length} ${38 + Math.sin(m.t * 2) * 1.5}) scale(.8)`}><Boat /></g>
      </svg>
      {cue && <p className="caption"><span>{cue.text}</span></p>}
      <div className="curtain" style={{ opacity: Math.max(1 - glide(m.t, 0, 0.6), ending) }} />
    </div>
  );
}

const waves = Array.from({ length: 9 }, (_, row) => {
  let d = `M-200 0`;
  for (let x = -200; x < 5200; x += 120) d += `q30 ${row % 2 ? -16 : 16} 60 0t60 0`;
  return d;
});

function Sea({ shift, t }: { shift: number; t: number }) {
  return (
    <svg className="sea" viewBox="0 0 1920 1080">
      {waves.map((d, row) => (
        <path
          key={row}
          d={d}
          transform={`translate(${(((shift * (0.5 + row * 0.08) + Math.sin(t * 0.5 + row) * 14) % 360) - 360).toFixed(2)} ${60 + row * 124})`}
          fill="none"
          stroke="var(--wave)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={`${70 + row * 14} ${290 - row * 14}`}
          strokeDashoffset={row * 137}
        />
      ))}
    </svg>
  );
}
