import type { ReactNode } from 'react';
import { Island } from '../src/art/Island';
import { Round, type ToneName } from '../src/art/iso';
import type { LandmarkName } from '../src/art/landmarks';
import { Logo } from '../src/components/Layout';
import type { Localized } from '../src/i18n';
import { ease, Show, type Moment } from './kit';

// Pieces that every video uses.

/** The name of the video under an island, shown with the line called `title`. */
export const titleScene = (title: Localized, landmark: LandmarkName, seed: number) => (m: Moment) => (
  <div className="title">
    <svg viewBox="0 0 260 230" width={800} overflow="visible">
      <g transform={`translate(130 ${140 + Math.sin(m.t * 1.4) * 2})`}><Island landmark={landmark} seed={seed} /></g>
    </svg>
    <Show t={m.t} at={m.start('title') - 0.2}><h1>{title[m.lang]}</h1></Show>
  </div>
);

/** Three things to remember (lines `sum` and `sum1` to `sum3`), then the exercise (line `turn`). */
export const summaryScene = (points: Localized[], landmark: LandmarkName, seed: number) => (m: Moment) => {
  const leave = m.start('turn') - 0.35;
  const remember: Localized = { en: 'Remember', ar: 'تذكر' };
  const turn: Localized = { en: 'Your turn', ar: 'دورك الآن' };
  return (
    <>
      <div className="points-scene">
        <Show t={m.t} at={m.start('sum')} until={leave}><h2>{remember[m.lang]}</h2></Show>
        {points.map((point, i) => (
          <div key={i}><Show t={m.t} at={m.start(`sum${i + 1}`)} until={leave}>
            <p><b style={{ background: ['#ff7d5c', '#ffd04d', '#4cd9c5'][i] }}>{i + 1}</b> {point[m.lang]}</p>
          </Show></div>
        ))}
      </div>
      {m.t > leave && (
        <div className="closing">
          <Show t={m.t} at={leave + 0.3}>
            <svg viewBox="0 0 260 215" width={640} overflow="visible"><g transform="translate(130 125)"><Island landmark={landmark} seed={seed} /></g></svg>
            <h1>{turn[m.lang]}</h1>
            <Logo />
          </Show>
        </div>
      )}
    </>
  );
};

/** A small person standing on (0,0). */
export function Person({ tone, cook = false, sad = false, skin = '#e8b48a', hair = '#4a2a24' }: { tone: ToneName; cook?: boolean; sad?: boolean; skin?: string; hair?: string }) {
  return (
    <g>
      <ellipse rx={24} ry={12} fill="#04161d" opacity={0.3} />
      <Round at={[0, 0]} r={[19, 13]} h={40} tone={tone} />
      {cook && <path d="M-11 -30Q0 -24 11 -30L15 -3Q0 7 -15 -3Z" fill="#fff" />}
      <circle cy={-53} r={14} fill={skin} />
      {cook ? (
        <>
          <path d="M-13 -60V-72H13V-60Q0 -55 -13 -60Z" fill="#e6f1f2" />
          <path d="M-13 -70C-24 -72 -20 -86 -10 -84C-6 -92 8 -92 10 -84C20 -86 24 -72 13 -70Q0 -66 -13 -70Z" fill="#fff" />
        </>
      ) : (
        <path d="M-14 -53C-16 -72 16 -72 14 -53C10 -62 -4 -62 -14 -53Z" fill={hair} />
      )}
      <circle cx={-5} cy={-52} r={1.9} fill="#0b2935" /><circle cx={5} cy={-52} r={1.9} fill="#0b2935" />
      <path d={sad ? 'M-4 -44Q0 -48 4 -44' : 'M-4 -46Q0 -43 4 -46'} fill="none" stroke="#0b2935" strokeWidth={1.5} strokeLinecap="round" />
    </g>
  );
}

/** A browser window. The address is written from left to right in every language. */
export const Browser = ({ address, caret = false, children }: { address: string; caret?: boolean; children?: ReactNode }) => (
  <div className="browser">
    <div className="browser-bar" dir="ltr"><i /><i /><i /><span>{address}{caret && <u />}</span></div>
    <div className="browser-page">{children}</div>
  </div>
);

/** A web page, first as bare HTML and then with its CSS. */
export function WebPage({ m, html, css, likes = 12, pressed = 0 }: { m: Moment; html: number; css: number; likes?: number; pressed?: number }) {
  const words = { title: { en: 'History books', ar: 'كتب التاريخ' }, text: { en: 'Old cities, great travelers, and the stories they left behind.', ar: 'مدن قديمة، ورحالة عظماء، وقصص بقيت من بعدهم.' }, like: { en: 'Like', ar: 'أعجبني' } } satisfies Record<string, Localized>;
  const page = (style: 'plain' | 'styled') => (
    <div className={`page ${style}`} style={{ opacity: style === 'styled' ? css : 1 }}>
      <h3 style={{ opacity: ease(html * 3, 0, 1) }}>{words.title[m.lang]}</h3>
      <p style={{ opacity: ease(html * 3, 1, 1) }}>{words.text[m.lang]}</p>
      <svg viewBox="0 0 300 130" preserveAspectRatio="xMidYMid slice" style={{ opacity: ease(html * 3, 2, 1) }}>
        <rect width={300} height={130} fill="#b5dcff" />
        <circle cx={240} cy={34} r={16} fill="#ffd04d" />
        <path d="M0 130V96L60 60 110 100 170 48 240 104 300 80V130Z" fill="#4fb872" />
        <path d="M120 130V74H132V62H146V74H160V62H174V74H186V130Z" fill="#dd9f22" /><path d="M145 130V108a8 8 0 0 1 16 0V130Z" fill="#5c3519" />
      </svg>
      <span className="like" style={{ opacity: ease(html * 3, 2, 1), transform: `scale(${1 - pressed * 0.12})` }}>♥ {words.like[m.lang]} {likes}</span>
    </div>
  );
  return <>{page('plain')}{css > 0 && page('styled')}</>;
}

/** The arrow of a mouse, with its tip on (0,0). */
export const Pointer = ({ x, y, press = 0 }: { x: number; y: number; press?: number }) => (
  <svg className="pointer" viewBox="-4 -4 40 52" width={84} style={{ transform: `translate(${x}px, ${y}px) scale(${1 - press * 0.15})` }}>
    <path d="M0 0V34L9 26 15 40 22 37 16 24H28Z" fill="#fff" stroke="#04161d" strokeWidth={3} strokeLinejoin="round" />
  </svg>
);
