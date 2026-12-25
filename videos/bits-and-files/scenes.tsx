import type { Localized } from '../../src/i18n';
import { ease, glide, mix, pops, Show, type Moment, type SceneList, type Sound, type Version } from '../kit';
import { summaryScene, titleScene } from '../parts';

const points: Localized[] = [
  { en: 'Everything is made of bits', ar: 'كل شيء مصنوع من بتات' },
  { en: 'The program decides what they mean', ar: 'البرنامج يحدد معناها' },
  { en: 'A file is a row of bytes with a name', ar: 'الملف صفّ من البايتات له اسم' },
];

export const scenes: SceneList = [
  { Scene: Keep },
  { from: 'title', Scene: titleScene({ en: 'Text, images and files', ar: 'النصوص والصور والملفات' }, 'bars', 5) },
  { from: 'bit', Scene: Switches },
  { from: 'mean', Scene: Meaning },
  { from: 'text', Scene: Letters },
  { from: 'picture', Scene: Pixels },
  { from: 'file', Scene: File },
  { from: 'sum', Scene: summaryScene(points, 'blocks', 5) },
];

export const sounds = (m: Version): Sound[] => [
  ...[0, 1, 2].map((i): Sound => ({ t: m.start('switches') + 0.3 + i * 0.2, kind: 'pop' })),
  ...flips(m).map((t): Sound => ({ t, kind: 'step' })),
  { t: m.start('byte') + 0.2, kind: 'pop' },
  ...[0, 1].map((i): Sound => ({ t: turnedOn(m, i), kind: 'step' })),
  { t: m.start('sixty') + 0.2, kind: 'good' },
  ...pops(m, 'price', 'letter', 'gray', 'unicode', 'sum1', 'sum2', 'sum3'),
  ...[0, 1, 2].map((i): Sound => ({ t: m.start('cab') + 0.3 + i * 0.5, kind: 'pop' })),
  ...colorStarts(m).map((t): Sound => ({ t, kind: 'pop' })),
  { t: named(m), kind: 'good' },
  { t: renamed(m), kind: 'step' },
];

// ---------- A cat made of pixels ----------

const cat = [
  '..o..........o..',
  '..oo........oo..',
  '..opo......opo..',
  '..oooooooooooo..',
  '.oooodoooodoooo.',
  '.oooooooooooooo.',
  '.oogkoooooogkoo.',
  '.ookkooooookkoo.',
  '.ooooooppoooooo.',
  '.owwowwwwwwowwo.',
  '..owwwwkkwwwwo..',
  '...oowwwwwwoo...',
  '....rrrrrrrr....',
  '....ooooysoo....',
];
const paint: Record<string, string> = { '.': '#73b6f5', o: '#f59a4c', d: '#c96b22', p: '#ff8fb8', g: '#ffffff', k: '#14222b', w: '#fff1dd', r: '#d2512f', y: '#ffd04d', s: '#f59a4c' };
const SIDE = 16;

const Cat = ({ gap = 0 }: { gap?: number }) => (
  <g>
    {cat.flatMap((row, y) => [...row].map((key, x) => (
      <rect key={`${x}-${y}`} x={x * 10 + gap / 2} y={y * 10 + gap / 2} width={10 - gap + (gap ? 0 : 0.4)} height={10 - gap + (gap ? 0 : 0.4)} rx={gap} fill={paint[key]} />
    )))}
  </g>
);

// ---------- A poem, a song and a photo ----------

function Keep(m: Moment) {
  const line: Localized[] = [{ en: 'The sea was calm,', ar: 'كان البحر هادئًا،' }, { en: 'the moon was near,', ar: 'وكان القمر قريبًا،' }, { en: 'and every star', ar: 'وكل نجم' }, { en: 'was shining clear.', ar: 'في السماء مضيء.' }];
  return (
    <div className="keep">
      {[0, 1, 2].map((i) => {
        const come = ease(m.t, m.start('keep') + [0.6, 1.4, 2.1][i], 0.7);
        const turn = glide(m.t, m.start('switches') + 0.3 + i * 0.2, 0.8);
        return (
          <div key={i} className={`thing ${turn > 0.5 ? 'digits' : ['sun', 'pink', 'sky'][i]}`} style={{ opacity: come, transform: `translateY(${(1 - come) * 100 + Math.sin(m.t * 1.6 + i) * 6}px) scaleX(${Math.abs(Math.cos(turn * Math.PI)).toFixed(4)})` }}>
            {turn > 0.5 ? (
              <p dir="ltr">{Array.from({ length: 80 }, (_, n) => {
                const on = ((n * 7 + i * 3 + Math.floor(n / (3 + i))) % 5 + Math.floor(m.t * 1.5 + n * 0.37)) % 2;
                return <span key={n} className={on ? 'on' : undefined}>{on}</span>;
              })}</p>
            ) : i === 0 ? (
              <div className="poem">{line.map((words, n) => <p key={n}>{words[m.lang]}</p>)}</div>
            ) : i === 1 ? (
              <svg viewBox="-110 -110 220 220"><path d="M-34 44V-44L46-60V28M-34 44a20 16 0 1 1-1-1M46 28a20 16 0 1 1-1-1" fill="none" stroke="#3d0820" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" /></svg>
            ) : (
              <svg viewBox="0 0 160 140" preserveAspectRatio="xMidYMid slice"><Cat /></svg>
            )}
          </div>
        );
      })}
    </div>
  );
}

// ---------- Eight switches ----------

const values = [128, 64, 32, 16, 8, 4, 2, 1];
/** When the first switch goes on, off and on again. */
const flips = (m: Version) => {
  const [from, to] = [m.start('onoff'), m.end('onoff')];
  return [m.start('bit') + 0.9, from + (to - from) * 0.12, from + (to - from) * 0.62];
};
const turnedOn = (m: Version, i: number) => mix(m.start('add'), m.end('add'), [0.25, 0.5][i]);

function Switch({ on, value, show = 1, big = false }: { on: number; value?: number; show?: number; big?: boolean }) {
  return (
    <div className={big ? 'switch big' : 'switch'}>
      <div className="track" style={{ background: `color-mix(in srgb, #ffd04d ${on * 100}%, #1b3e4c)` }}>
        <i style={{ transform: `translateY(${mix(100, 0, on)}%)` }} />
      </div>
      <strong style={{ color: on > 0.5 ? '#ffd873' : 'var(--muted)' }}>{on > 0.5 ? 1 : 0}</strong>
      {value !== undefined && <small style={{ opacity: show }}>{value}</small>}
    </div>
  );
}

function Switches(m: Moment) {
  const { t } = m;
  const words = { bit: { en: '1 bit', ar: 'بت واحد' }, byte: { en: '8 bits = 1 byte', ar: '8 بتات = 1 بايت' }, off: { en: 'Off', ar: 'مطفأ' }, on: { en: 'On', ar: 'يعمل' } } satisfies Record<string, Localized>;
  const spread = glide(t, m.start('byte') - 0.1, 0.9);
  const single = flips(m).reduce((now, at, i) => (i % 2 ? now - glide(t, at, 0.25) : now + glide(t, at, 0.25)), 0);
  const added = t > m.start('sixty') + 0.2;
  return (
    <div className="bits-scene">
      {spread < 1 && (
        <div className="one-bit" style={{ opacity: 1 - ease(spread, 0.4, 0.6), transform: `scale(${mix(1, 0.6, spread)})` }}>
          <Switch on={single} big />
          <h2>{t < m.start('onoff') ? words.bit[m.lang] : words[single > 0.5 ? 'on' : 'off'][m.lang]}</h2>
        </div>
      )}
      {spread > 0 && (
        <>
          <div className="eight" dir="ltr" style={{ gap: mix(0, 26, spread) }}>
            {values.map((value, i) => {
              const wait = m.start('values') + (m.end('values') - m.start('values')) * 0.35 + (7 - i) * 0.32;
              const on = i === 1 ? glide(t, turnedOn(m, 0), 0.25) : i === 7 ? glide(t, turnedOn(m, 1), 0.25) : 0;
              return <div key={value} style={{ opacity: ease(spread, 0.3, 0.7) }}><Switch on={on} value={value} show={ease(t, wait, 0.35)} /></div>;
            })}
          </div>
          <div className="result">
            <Show t={t} at={m.start('byte') + 0.6} until={m.start('add') - 0.4}><h2>{words.byte[m.lang]}</h2></Show>
            <Show t={t} at={turnedOn(m, 0)}><p dir="ltr" className="sum">64{t > turnedOn(m, 1) && ' + 1'}{added && <> = <b>65</b></>}</p></Show>
            <Show t={t} at={m.start('binary')}><p dir="ltr" className="sum small"><span>01000001</span> = 65</p></Show>
          </div>
        </>
      )}
    </div>
  );
}

// ---------- One number, three meanings ----------

const Byte = ({ digits }: { digits: string }) => (
  <p className="byte-row" dir="ltr">{[...digits].map((digit, i) => <span key={i} className={digit === '1' ? 'on' : undefined}>{digit}</span>)}</p>
);

function Meaning(m: Moment) {
  const cards: { id: string; color: string; name: Localized }[] = [
    { id: 'price', color: 'coral', name: { en: 'A price', ar: 'سعر' } },
    { id: 'letter', color: 'aqua', name: { en: 'A letter', ar: 'حرف' } },
    { id: 'gray', color: 'sun', name: { en: 'A gray dot', ar: 'نقطة رمادية' } },
  ];
  return (
    <div className="meaning-scene">
      <div style={{ opacity: ease(m.t, m.start('mean') - 0.5) }}><Byte digits="01000001" /></div>
      <div className="three-cards">
        {cards.map(({ id, color, name }, i) => {
          const wave = Math.sin(Math.PI * glide(m.t, m.start('decides') + 0.5 + i * 0.25, 0.7));
          return (
            <div key={id}><Show t={m.t} at={m.start(id)}><div className={`reading ${color}`} style={{ transform: `translateY(${-wave * 22}px)` }}>
              {id === 'price' ? <strong dir="ltr">$65</strong> : id === 'letter' ? <strong>A</strong> : <i />}
              <p>{name[m.lang]}</p>
            </div></Show></div>
          );
        })}
      </div>
    </div>
  );
}

// ---------- A number for every letter ----------

function Letters(m: Moment) {
  const { t } = m;
  const old = [['C', '67', '01000011'], ['A', '65', '01000001'], ['B', '66', '01000010']];
  const modern = [['ب', '1576'], ['海', '28023'], ['😀', '128512']];
  const change = m.start('unicode') + 0.2;
  const list = { en: 'Unicode', ar: 'Unicode' } satisfies Localized;
  return (
    <div className="letters" dir="ltr">
      {[0, 1, 2].map((i) => {
        const turn = glide(t, change + i * 0.2, 0.8);
        const back = turn > 0.5;
        const [letter, code, bits] = back ? modern[i] : old[i];
        const at = m.start('cab') + 0.3 + i * 0.5;
        return (
          <div key={i} className={`letter ${['coral', 'sun', 'aqua'][i]}`} style={{ opacity: ease(t, m.start('text') - 0.3 + i * 0.2), transform: `scaleX(${Math.abs(Math.cos(turn * Math.PI)).toFixed(4)})` }}>
            <strong>{letter}</strong>
            <p style={{ opacity: back ? 1 : ease(t, at, 0.4) }}>{code}</p>
            <small style={{ opacity: back ? 1 : ease(t, at + 0.9, 0.4) }}>{back ? list[m.lang] : bits}</small>
          </div>
        );
      })}
    </div>
  );
}

// ---------- A picture up close ----------

const colorStarts = (m: Version) => [0.42, 0.62, 0.82].map((part) => mix(m.start('rgb'), m.end('rgb'), part));

function Pixels(m: Moment) {
  const { t } = m;
  const near = glide(t, m.start('picture') + 1.2, 2);
  const gap = ease(t, m.start('pixels') - 0.6, 0.8) * 1.1;
  const pick = ease(t, m.start('rgb') + 0.2, 0.5);
  const [column, row] = [3, 5];
  const colors: [string, number, Localized][] = [['#ff5a4a', 245, { en: 'Red', ar: 'أحمر' }], ['#45c46b', 154, { en: 'Green', ar: 'أخضر' }], ['#4a90f5', 76, { en: 'Blue', ar: 'أزرق' }]];
  return (
    <div className="split pixels-scene">
      <svg viewBox={`-4 -4 ${SIDE * 10 + 8} 148`} width={mix(300, 790, near)} style={{ filter: near < 0.6 ? `blur(${(0.6 - near) * 4}px)` : undefined }}>
        <rect x={-3} y={-3} width={166} height={146} rx={4} fill="#04161d" />
        <Cat gap={gap} />
        {pick > 0 && <rect x={column * 10 - 1.5} y={row * 10 - 1.5} width={13} height={13} rx={2.5} fill={paint.o} stroke="#fff" strokeWidth={2} opacity={pick} />}
      </svg>
      <div className="colors">
        <Show t={t} at={m.start('rgb') + 0.3}><div className="swatch" style={{ background: 'rgb(245 154 76)' }} /></Show>
        {colors.map(([fill, amount, name], i) => {
          const grow = glide(t, colorStarts(m)[i] - 0.1, 0.7);
          return (
            <div key={fill} className="amount" style={{ opacity: ease(t, m.start('rgb') + 0.5) }}>
              <span>{name[m.lang]}</span>
              <div><i style={{ width: `${(amount / 255) * 100 * grow}%`, background: fill }} /></div>
              <b>{Math.round(amount * grow)}</b>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ---------- A file ----------

const named = (m: Version) => mix(m.start('file'), m.end('file'), 0.5);
const renamed = (m: Version) => m.start('rename') + 0.6;
const bytes = [255, 216, 255, 224, 0, 16, 74, 70, 73, 70, 0, 1, 245, 154, 76, 115];

function File(m: Moment) {
  const { t } = m;
  const words = { photo: { en: 'Opens with a photo program', ar: 'يفتحه برنامج الصور' }, text: { en: 'Opens with a text program', ar: 'يفتحه برنامج النصوص' }, same: { en: 'The same bytes', ar: 'البايتات نفسها' } } satisfies Record<string, Localized>;
  const changed = t > renamed(m);
  const flash = ease(t, m.start('ending'), 0.4);
  return (
    <div className="file-scene">
      <div className="file-name" dir="ltr" style={{ opacity: ease(t, named(m)), transform: `translateY(${(1 - ease(t, named(m))) * -40}px)` }}>
        cat<span className={changed ? 'coral' : 'sun'} style={flash ? { background: 'var(--tint)', color: 'var(--on)', transform: `scale(${1 + 0.25 * Math.sin(Math.PI * glide(t, changed ? renamed(m) : m.start('ending'), 0.5))})` } : undefined}>{changed ? '.txt' : '.jpg'}</span>
      </div>
      <div className="bytes" dir="ltr">
        {bytes.map((byte, i) => {
          const come = ease(t, m.start('file') - 0.3 + i * 0.07, 0.45);
          return <span key={i} style={{ opacity: come, transform: `translateY(${(1 - come) * (i % 2 ? 70 : -70)}px)`, background: t > m.start('rename') + 1.6 ? '#1d4d5c' : undefined }}>{byte}</span>;
        })}
      </div>
      <div className="opens">
        <Show t={t} at={mix(m.start('ending'), m.end('ending'), 0.45)} until={renamed(m)}><p><svg viewBox="0 0 160 140" width={110}><Cat /></svg>{words.photo[m.lang]}</p></Show>
        <div className="over"><Show t={t} at={renamed(m) + 0.3} until={mix(m.start('rename'), m.end('rename'), 0.6)}><p>{words.text[m.lang]}</p></Show></div>
        <div className="over"><Show t={t} at={mix(m.start('rename'), m.end('rename'), 0.6) + 0.3}><p className="stamp"><span>{words.same[m.lang]}</span></p></Show></div>
      </div>
    </div>
  );
}
