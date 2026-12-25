import type { ReactNode } from 'react';
import { Island } from '../../src/art/Island';
import { Box, Round } from '../../src/art/iso';
import { Landmark, type LandmarkName } from '../../src/art/landmarks';
import type { Localized } from '../../src/i18n';
import { ease, glide, mix, pops, type Moment, type SceneList, type Sound, type Version } from '../kit';
import { Person, summaryScene, titleScene } from '../parts';

const points: Localized[] = [
  { en: 'Storage keeps things for years', ar: 'التخزين يحفظ الأشياء سنوات' },
  { en: 'Memory holds what you use now', ar: 'الذاكرة تحمل ما تستخدمه الآن' },
  { en: 'The processor does the work', ar: 'المعالج يقوم بالعمل' },
];

export const scenes: SceneList = [
  { Scene: Three },
  { from: 'title', Scene: titleScene({ en: 'Inside a computer', ar: 'داخل الحاسوب' }, 'chip', 7) },
  { from: 'kitchen', Scene: Kitchen },
  { from: 'photo', Scene: Photo },
  { from: 'why', Scene: Power },
  { from: 'shop', Scene: Shop },
  { from: 'sum', Scene: summaryScene(points, 'chip', 7) },
];

export const sounds = (m: Version): Sound[] => [
  ...[0, 1, 2].map((i): Sound => ({ t: m.start('same') + 0.6 + i * 0.25, kind: 'pop' })),
  ...pops(m, 'cupboard', 'table', 'cook', 'storage', 'memory', 'processor', 'photo1', 'cores', 'ram', 'ssd', 'sum1', 'sum2', 'sum3'),
  { t: m.start('photo2') + 0.5, kind: 'step' },
  { t: m.start('photo3') + 0.4, kind: 'step' },
  { t: m.end('photo3') + 0.4, kind: 'good' },
  { t: off1(m), kind: 'bad' },
  { t: m.start('save') + 0.8, kind: 'step' },
  { t: off2(m), kind: 'step' },
  { t: off2(m) + DARK, kind: 'good' },
];

// ---------- The three parts, as a kitchen and as a computer ----------

type Part = 'storage' | 'memory' | 'processor';
const spots: Record<Part, number> = { storage: 180, memory: 480, processor: 780 };
const names: Record<Part, Localized> = {
  storage: { en: 'Storage', ar: 'التخزين' },
  memory: { en: 'Memory', ar: 'الذاكرة' },
  processor: { en: 'Processor', ar: 'المعالج' },
};

const Drawers = () => (
  <g>
    {(['wood', 'sun', 'wood'] as const).map((tone, i) => (
      <Box
        key={i}
        at={[-34, -28, i * 27]}
        size={[68, 52, 26]}
        tone={tone}
        left={<><rect x={5} y={4} width={58} height={18} rx={2} fill="none" stroke="#5c3519" strokeWidth={2} /><rect x={26} y={10} width={16} height={4} rx={2} fill="#5c3519" /></>}
      />
    ))}
  </g>
);

const Memory = () => (
  <g>
    <Box at={[-52, -36]} size={[104, 70, 8]} tone="sky" />
    {[-42, -10, 22].map((a) => <Box key={a} at={[a, -26, 8]} size={[22, 48, 5]} tone="white" />)}
  </g>
);

const Cupboard = () => (
  <Box
    at={[-34, -24]}
    size={[68, 46, 92]}
    tone="wood"
    left={
      <>
        <rect x={5} y={5} width={58} height={80} rx={2} fill="#5c3519" />
        {[30, 57].map((y) => <rect key={y} x={5} y={y} width={58} height={3} fill="#b9834f" />)}
        {[['#ff7d5c', 9, 14, 16], ['#ffd04d', 26, 18, 12], ['#4fb872', 43, 11, 19], ['#ff8fb8', 9, 41, 16], ['#e6f1f2', 26, 38, 19], ['#ffd04d', 43, 43, 14], ['#73b6f5', 9, 68, 17], ['#ff7d5c', 26, 66, 19], ['#9be58f', 43, 70, 15]].map(([fill, x, y, h], i) => (
          <rect key={i} x={x} y={y} width={14} height={h} rx={3} fill={String(fill)} />
        ))}
      </>
    }
    right={<rect x={6} y={6} width={34} height={78} rx={2} fill="none" stroke="#5c3519" strokeWidth={2} />}
  />
);

const Table = () => (
  <g>
    {[[-46, -30], [38, -30], [-46, 24], [38, 24]].map(([a, b]) => <Box key={`${a}${b}`} at={[a, b]} size={[8, 8, 36]} tone="wood" />)}
    <Box at={[-52, -36, 36]} size={[104, 74, 7]} tone="wood" />
    <Box at={[-34, -14, 43]} size={[42, 30, 3]} tone="white" />
    <Round at={[-20, 0, 46]} r={[8, 6]} h={9} tone="coral" />
    <Round at={[-2, 2, 46]} r={[8, 6]} h={9} tone="leaf" />
    <Round at={[34, -14, 43]} r={[10, 14]} h={11} tone="sky" />
  </g>
);

const kitchen: Record<Part, { name: Localized; art: ReactNode; from: string; to: string }> = {
  storage: { name: { en: 'Cupboard', ar: 'الخزانة' }, art: <Cupboard />, from: 'cupboard', to: 'storage' },
  memory: { name: { en: 'Table', ar: 'الطاولة' }, art: <Table />, from: 'table', to: 'memory' },
  processor: { name: { en: 'Cook', ar: 'الطبّاخ' }, art: <g transform="scale(1.35)"><Person tone="aqua" cook /></g>, from: 'cook', to: 'processor' },
};
const computer: Record<Part, ReactNode> = { storage: <Drawers />, memory: <Memory />, processor: <Landmark name="chip" /> };
const partNames = ['storage', 'memory', 'processor'] as const;

const Floor = () => (
  <g>
    <ellipse cy={6} rx={126} ry={66} fill="var(--shallow)" opacity={0.25} />
    <ellipse rx={104} ry={54} fill="#1d5563" />
  </g>
);

const Label = ({ y, opacity = 1, children }: { y: number; opacity?: number; children: ReactNode }) => (
  <text y={y} fontSize={30} textAnchor="middle" fill="var(--ink)" opacity={opacity}>{children}</text>
);

function Kitchen(m: Moment) {
  const { t } = m;
  return (
    <svg className="whole tags" viewBox="0 0 960 540">
      {partNames.map((part) => {
        const { name, art, from, to } = kitchen[part];
        const come = ease(t, m.start(from) - 0.1, 0.6);
        const turn = glide(t, m.start(to) + 0.9, 0.8);
        const active = t > m.start(to) && t < m.end(to) + 0.4;
        return (
          <g key={part} transform={`translate(${spots[part]} 275)`}>
            <g opacity={ease(t, m.start('kitchen') - 0.6, 0.8)}><Floor /></g>
            {active && <ellipse rx={104} ry={54} fill="none" stroke="#ffd04d" strokeWidth={4} opacity={ease(t, m.start(to))} />}
            {turn < 1 && <g transform={`translate(0 ${(1 - come) * -70 + 8})`} opacity={come * (1 - turn)}>{art}</g>}
            {turn > 0 && <g transform={`translate(0 ${(1 - turn) * 24 + 4})`} opacity={turn}>{computer[part]}</g>}
            <Label y={104} opacity={come * (1 - glide(turn, 0, 0.5))}>{name[m.lang]}</Label>
            <Label y={104} opacity={glide(turn, 0.5, 0.5)}>{names[part][m.lang]}</Label>
          </g>
        );
      })}
    </svg>
  );
}

// ---------- Three machines that look different ----------

function Three(m: Moment) {
  const machines: LandmarkName[] = ['phone', 'monitor', 'servers'];
  return (
    <svg className="whole" viewBox="0 0 960 540">
      {machines.map((machine, i) => {
        const come = ease(m.t, 0.5 + i * 0.45, 0.8);
        return (
          <g key={machine} transform={`translate(${170 + i * 310} ${220 + (1 - come) * 90 + Math.sin(m.t * 1.4 + i) * 2})`} opacity={come}>
            <Island landmark={machine} seed={i * 3 + 2} />
            {(['wood', 'sky', 'aqua'] as const).map((tone, part) => {
              const drop = ease(m.t, m.start('same') + 0.6 + part * 0.25 + i * 0.06, 0.5);
              return <g key={tone} transform={`translate(${(part - 1) * 62} ${156 - (1 - drop) * 40})`} opacity={drop}><Box at={[-14, -14]} size={[28, 28, 20]} tone={tone} /></g>;
            })}
          </g>
        );
      })}
    </svg>
  );
}

// ---------- Opening a photo ----------

const Picture = () => (
  <g>
    <rect x={-31} y={-24} width={62} height={48} rx={5} fill="#fff" />
    <rect x={-26} y={-19} width={52} height={38} fill="#73b6f5" />
    <circle cx={13} cy={-9} r={6} fill="#ffd04d" />
    <path d="M-26 19V9L-11 -5 2 8 9 2 26 15V19Z" fill="#4fb872" />
  </g>
);

const COLS = 16;
const ROWS = 11;
/** The same photo, as the dots of a screen. */
const dot = (x: number, y: number) => {
  if ((x - 11.5) ** 2 + (y - 3) ** 2 < 4) return '#ffd04d';
  const hill = Math.max(8 - Math.abs(x - 4) * 0.9, 6 - Math.abs(x - 12) * 0.7);
  return ROWS - y <= hill * 0.8 ? '#4fb872' : '#73b6f5';
};

function Photo(m: Moment) {
  const { t } = m;
  const active: Part | undefined = t > m.start('photo4') ? undefined : t > m.start('photo3') ? 'processor' : t > m.start('photo2') ? 'memory' : t > m.start('photo1') ? 'storage' : undefined;
  const copy = glide(t, m.start('photo2') + 0.5, 1.4);
  const read = glide(t, m.start('photo3') + 0.4, 1.4);
  const drawn = Math.max(0, Math.min(1, (t - m.start('photo3') - 1.8) / (m.end('photo3') - m.start('photo3') - 1.5)));
  const closed = ease(t, m.start('photo4') + 0.7, 0.5);
  const line = (on: boolean) => ({ stroke: on ? '#ffd04d' : 'var(--route)', strokeWidth: 5, strokeLinecap: 'round', strokeDasharray: '1 14', strokeDashoffset: on ? -t * 45 : 0 }) as const;
  return (
    <svg className="whole tags" viewBox="0 0 960 540">
      <path d="M290 318H370" {...line(copy > 0 && copy < 1)} />
      <path d="M590 318H670" {...line(read > 0 && read < 1)} />
      {partNames.map((part) => (
        <g key={part} transform={`translate(${spots[part]} 318)`}>
          <Floor />
          {part === active && <ellipse rx={104} ry={54} fill="none" stroke="#ffd04d" strokeWidth={4} />}
          <g transform="translate(0 4)">{computer[part]}</g>
          <Label y={98}>{names[part][m.lang]}</Label>
        </g>
      ))}
      <g transform={`translate(${spots.storage} ${190 - (1 - ease(t, m.start('photo') + 0.6)) * 60}) scale(1.2)`} opacity={ease(t, m.start('photo') + 0.6)}><Picture /></g>
      {copy > 0 && closed < 1 && <g transform={`translate(${mix(spots.storage, spots.memory, copy)} ${mix(190, 240, copy) - Math.sin(copy * Math.PI) * 50}) scale(${1.2 * (1 - closed * 0.4)})`} opacity={1 - closed}><Picture /></g>}
      {read > 0 && read < 1 && <g transform={`translate(${mix(spots.memory, spots.processor, read)} ${mix(240, 285, read)}) scale(${mix(1.2, 0.5, read)})`} opacity={1 - ease(read, 0.8, 0.2)}><Picture /></g>}
      {/* The screen, one dot after another */}
      <g transform={`translate(${spots.processor - 100} 92)`} opacity={ease(t, m.start('photo') + 0.9)}>
        <rect x={-9} y={-9} width={218} height={155.5} rx={12} fill="#e6f1f2" />
        <rect width={200} height={137.5} rx={4} fill="#04161d" />
        <g opacity={1 - closed}>
          {Array.from({ length: Math.floor(drawn * COLS * ROWS) }, (_, i) => (
            <rect key={i} x={(i % COLS) * 12.5 + 0.5} y={Math.floor(i / COLS) * 12.5 + 0.5} width={11.5} height={11.5} rx={1.5} fill={dot(i % COLS, Math.floor(i / COLS))} />
          ))}
        </g>
      </g>
    </svg>
  );
}

// ---------- When the power goes off ----------

/** How long the lights stay off. */
const DARK = 1.5;
const off1 = (m: Version) => m.start('lost') + (m.end('lost') - m.start('lost')) * 0.45;
const off2 = (m: Version) => m.start('safe') + (m.end('safe') - m.start('safe')) * 0.3;

function Power(m: Moment) {
  const { t } = m;
  const text: Localized = { en: 'My story begins by the sea…', ar: 'تبدأ قصتي عند البحر…' };
  const traits: Record<'storage' | 'memory', Localized[]> = {
    storage: [{ en: 'Remembers everything', ar: 'يتذكّر كل شيء' }, { en: 'Slow', ar: 'بطيء' }],
    memory: [{ en: 'Very fast', ar: 'سريعة جدًا' }, { en: 'Forgets without power', ar: 'تنسى بلا كهرباء' }],
  };
  const dark = [off1(m), off2(m)].reduce((sum, at) => sum + ease(t, at, 0.12) - ease(t, at + DARK, 0.4), 0);
  const wrote = (from: number) => Math.min(1, Math.max(0, (t - from) / 2));
  const typed = t < off1(m) ? wrote(m.start('write') + 0.2) : t < m.start('save') - 0.2 ? 0 : t < off2(m) ? 1 : t > off2(m) + DARK + 0.2 ? 1 : 0;
  const letters = text[m.lang].slice(0, Math.floor(typed * text[m.lang].length));
  const saved = glide(t, m.start('save') + 0.8, 1.1);
  return (
    <>
      <div className="power">
        <div className="writing" style={{ opacity: ease(t, m.start('write') - 0.4) }}>
          <span>{letters}{dark < 0.5 && Math.sin(t * 7) > -0.3 && <u />}</span>
        </div>
        {(['memory', 'storage'] as const).map((part) => (
          <div key={part} className={`place ${part === 'memory' ? 'sky' : 'wood'}`} style={{ opacity: ease(t, m.start('why') - 0.5) }}>
            <svg viewBox="-95 -100 190 150" width={400} overflow="visible"><g transform="translate(0 6)">{computer[part]}</g></svg>
            <div>
              <h3>{names[part][m.lang]}</h3>
              {traits[part].map((trait, i) => {
                const [line, late] = part === 'storage' ? ['slow', i ? 0.7 : 0.1] : ['quick', i ? 0.4 : 0.05];
                return <p key={i} style={{ opacity: ease(t, m.start(line) + (m.end(line) - m.start(line)) * late, 0.4) }}>{trait[m.lang]}</p>;
              })}
            </div>
          </div>
        ))}
      </div>
      <div className="dark" style={{ opacity: dark * 0.82 }} />
      <div className="notes">
        <div>{typed > 0 && <Note scale={ease(typed, 0, 0.3)} />}</div>
        <div>{saved > 0 && <Note scale={1} x={(1 - saved) * (m.lang === 'ar' ? 850 : -850)} y={-Math.sin(saved * Math.PI) * 130} />}</div>
      </div>
    </>
  );
}

const Note = ({ scale, x = 0, y = 0 }: { scale: number; x?: number; y?: number }) => (
  <svg viewBox="-24 -30 48 60" width={120} style={{ transform: `translate(${x}px, ${y}px) scale(${scale})` }}>
    <path d="M-21 -27H9L21 -15V27H-21Z" fill="#fff" /><path d="M9 -27V-15H21Z" fill="#b3cbd1" />
    <path d="M-13 -8H13M-13 1H13M-13 10H13M-13 19H3" stroke="#ff7d5c" strokeWidth={3.5} strokeLinecap="round" />
  </svg>
);

// ---------- A label in a shop ----------

function Shop(m: Moment) {
  const rows: { id: string; code: string; color: string; text: Localized }[] = [
    { id: 'cores', code: '8 cores', color: 'aqua', text: names.processor },
    { id: 'ram', code: '16 GB RAM', color: 'sky', text: names.memory },
    { id: 'ssd', code: '512 GB SSD', color: 'wood', text: names.storage },
  ];
  const active = rows.findLast(({ id }) => m.t >= m.start(id) - 0.1)?.id;
  const looks = (id: string) => ({ opacity: active === id ? ease(m.t, m.start(id) - 0.1, 0.5) : 0 });
  return (
    <div className="split files-scene">
      <div className="files" style={{ opacity: ease(m.t, m.start('shop') - 0.4) }}>
        {rows.map(({ id, code, color, text }) => (
          <div key={id} className={`file ${color}${id === active ? ' active' : ''}`}>
            <b dir="ltr">{code}</b>
            <span style={{ opacity: ease(m.t, m.start(id) + 0.3) }}>{text[m.lang]}</span>
          </div>
        ))}
      </div>
      <svg viewBox="-150 -150 300 270" width={800} overflow="visible">
        <Floor />
        <g {...looks('cores')}>
          {Array.from({ length: 8 }, (_, i) => {
            const [x, y] = [(i % 4) * 58 - 87, i < 4 ? -16 : 34];
            const pop = ease(m.t, m.start('cores') + 0.2 + i * 0.12, 0.35);
            return <g key={i} transform={`translate(${x} ${y - (1 - pop) * 24 - Math.abs(Math.sin(m.t * 5 + i)) * 3}) scale(.82)`} opacity={pop}><Person tone={(['aqua', 'coral', 'sky', 'pink'] as const)[(i * 3) % 4]} cook skin={['#e8b48a', '#8a5a3c', '#c98f5a', '#f2cba8'][(i * 5 + 1) % 4]} /></g>;
          })}
        </g>
        <g {...looks('ram')}><g transform="translate(0 14) scale(1.35)"><Table /></g></g>
        <g {...looks('ssd')}><g transform="translate(0 14) scale(1.35)"><Cupboard /></g></g>
      </svg>
    </div>
  );
}
