import type { ReactNode } from 'react';
import { Island } from '../../src/art/Island';
import { Box, project, Round } from '../../src/art/iso';
import { Icon, type IconName } from '../../src/components/Icon';
import { Logo } from '../../src/components/Layout';
import type { Localized } from '../../src/i18n';
import { ease, glide, mix, Show, type Moment, type Version } from '../kit';

export interface Sound {
  t: number;
  kind: 'pop' | 'step' | 'good' | 'bad';
}

/** Each scene slides in just before its first line. */
export const scenes: { from?: string; Scene: (m: Moment) => ReactNode }[] = [
  { Scene: Apps },
  { from: 'title', Scene: Title },
  { from: 'tea', Scene: Tea },
  { from: 'robot', Scene: Robot },
  { from: 'language', Scene: Code },
  { from: 'sum', Scene: Summary },
];

export const sounds = (m: Version): Sound[] => [
  ...apps.map((_, i): Sound => ({ t: m.start('inside') + 0.1 + i * 0.12, kind: 'pop' })),
  ...['tea1', 'tea2', 'tea3', 'tea4', 'line1', 'line2', 'line3', 'sum1', 'sum2', 'sum3'].map((id): Sound => ({ t: m.start(id), kind: 'pop' })),
  ...['run', 'swap'].flatMap((id) => program.map((_, i): Sound => ({ t: runStart(m, id) + i * PACE, kind: 'step' }))),
  { t: m.start('reached'), kind: 'good' },
  { t: m.start('order'), kind: 'bad' },
  { t: m.start('line4'), kind: 'good' },
  { t: m.start('wrong'), kind: 'bad' },
  { t: fixed(m), kind: 'good' },
];

// ---------- What apps are made of ----------

const apps = [
  ['#ff7d5c', '#2b0c04', 'M-52 10h26M-39-3v26M22 0h.1M44 20h.1M-60-34H60a26 26 0 0 1 26 26l6 44a22 22 0 0 1-40 14L36 32H-36l-16 18a22 22 0 0 1-40-14l6-44a26 26 0 0 1 26-26Z'],
  ['#ffd04d', '#2b1c00', 'M-34 44V-44L46-60V28M-34 44a20 16 0 1 1-1-1M46 28a20 16 0 1 1-1-1'],
  ['#4cd9c5', '#04302b', 'M-70-50H70V34H0L-34 62V34H-70ZM-36-20H36M-36 6H14'],
  ['#73b6f5', '#06223d', 'M0 66C-34 22-48 4-48-18a48 48 0 0 1 96 0C48 4 34 22 0 66ZM16-18a16 16 0 1 1-1-3'],
  ['#ff8fb8', '#3d0820', 'M-72-34H-34L-20-54H20L34-34H72V50H-72ZM26 8a26 26 0 1 1-1-4'],
  ['#9be58f', '#0c3014', 'M-66 56V-10M-22 56V-56M22 56V-30M66 56V10'],
] as const;

const codeWidths = [[90, 130, 70, 110], [120, 60, 140, 80], [70, 120, 100, 60], [130, 90, 60, 120], [80, 140, 90, 110], [110, 70, 130, 90]];

function Apps(m: Moment) {
  return (
    <div className="apps">
      {apps.map(([color, ink, d], i) => {
        const arrive = ease(m.t, 0.4 + i * 0.13, 0.7);
        const turn = glide(m.t, m.start('inside') + i * 0.12, 0.7);
        const front = turn < 0.5;
        const float = Math.sin(m.t * 1.6 + i * 1.3) * 7;
        return (
          <div
            key={i}
            className="app"
            style={{
              background: front ? color : 'var(--code-bg)',
              opacity: arrive,
              transform: `translateY(${(1 - arrive) * 120 + float}px) scaleX(${Math.abs(Math.cos(turn * Math.PI)).toFixed(4)})`,
            }}
          >
            <svg viewBox="-110 -110 220 220">
              {front ? (
                <path d={d} fill="none" stroke={ink} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
              ) : (
                codeWidths[i].map((width, line) => (
                  <rect key={line} x={-75 + (line === 1 || line === 2 ? 22 : 0)} y={-62 + line * 34} width={width * (line === 1 || line === 2 ? 0.8 : 1)} height={16} rx={8} fill={['#ff9a7f', '#ffd873', '#6fe3d2', '#ffabc9'][(line + i) % 4]} />
                ))
              )}
            </svg>
          </div>
        );
      })}
    </div>
  );
}

function Title(m: Moment) {
  const title: Localized = { en: 'What is a program?', ar: 'ما هو البرنامج؟' };
  const at = m.start('title') - 0.5;
  return (
    <div className="title">
      <svg viewBox="0 0 260 230" width={800} overflow="visible">
        <g transform={`translate(130 ${140 + Math.sin(m.t * 1.4) * 2})`}><Island landmark="monitor" seed={3} /></g>
      </svg>
      <Show t={m.t} at={at + 0.3}><h1>{title[m.lang]}</h1></Show>
    </div>
  );
}

// ---------- A recipe ----------

const teaSteps: Localized[] = [
  { en: 'Boil the water', ar: 'اغلِ الماء' },
  { en: 'Put the tea in the cup', ar: 'ضع الشاي في الكوب' },
  { en: 'Pour the hot water', ar: 'اسكب الماء الساخن' },
  { en: 'Wait three minutes', ar: 'انتظر ثلاث دقائق' },
];

function Tea(m: Moment) {
  const starts = ['tea1', 'tea2', 'tea3', 'tea4'].map(m.start);
  const turned = ease(m.t, m.start('recipe'), 0.6);
  const active = m.t > m.start('same') ? -1 : starts.filter((s) => m.t >= s).length - 1;
  const names: Localized[] = [{ en: 'Tea', ar: 'الشاي' }, { en: 'Program', ar: 'البرنامج' }];
  return (
    <div className="split">
      <div className="card">
        <h2>{names[turned > 0.5 ? 1 : 0][m.lang]}</h2>
        <ol>
          {teaSteps.map((step, i) => (
            <li key={i} className={i === active ? 'active' : undefined} style={{ opacity: 0.12 + 0.88 * ease(m.t, starts[i], 0.4) }}>
              <b>{i + 1}</b> {step[m.lang]}
            </li>
          ))}
        </ol>
      </div>
      <Kitchen t={m.t} starts={starts} computer={turned} />
    </div>
  );
}

function Kitchen({ t, starts: [boil, bag, pour, wait], computer }: { t: number; starts: number[]; computer: number }) {
  const lean = glide(t, pour - 0.35, 0.5) - glide(t, pour + 1.3, 0.5);
  const flowing = lean > 0.98;
  const fill = glide(t, pour + 0.1, 1.2);
  const dark = ease(t, wait, 1.6);
  const steam = (x: number, y: number, power: number, i: number) => {
    const age = (t * 0.55 + i / 3) % 1;
    return <path key={i} d={`M${x + i * 11 - 11} ${y - age * 34}q-6 -8 0 -16t0 -16`} stroke="#f3fbf9" strokeWidth={3.5} strokeLinecap="round" fill="none" opacity={Math.sin(age * Math.PI) * 0.6 * power} />;
  };
  return (
    <svg viewBox="-170 -170 340 300" width={980} overflow="visible">
      <g opacity={1 - computer}>
        <Box at={[-105, -78, -14]} size={[200, 156, 14]} tone="wood" />
        <Box at={[-92, -66, -46]} size={[14, 14, 32]} tone="wood" />
        {/* The kettle leans over the cup */}
        <g transform={`translate(${mix(-62, -14, lean)} ${mix(-26, -78, lean)}) rotate(${lean * 34})`}>
          <path d="M22 -10C40 -14 44 -30 52 -40L58 -36C52 -18 44 0 22 6Z" fill="#219a8c" />
          <Round at={[0, 0]} r={[30, 22]} h={40} tone="aqua" />
          <Round at={[0, 0, 40]} r={[17, 12]} h={6} tone="aqua" />
          <circle cy={-51} r={5} fill="#ff7d5c" />
          <path d="M-20 -38C-26 -78 26 -78 20 -38" fill="none" stroke="#1b3e4c" strokeWidth={6} strokeLinecap="round" />
        </g>
        {t > boil && [0, 1, 2].map((i) => steam(-62, -84, (1 - lean) * ease(t, boil + 0.2) * (1 - glide(t, pour + 1, 1)), i))}
        {flowing && <path d="M42 -72Q50 -40 50 2" stroke="#b5dcff" strokeWidth={6} strokeLinecap="round" fill="none" />}
        {/* The cup */}
        <g transform="translate(52 34)">
          <ellipse cy={3} rx={40} ry={20} fill="#5c3519" opacity={0.35} />
          <path d="M26 -34C54 -40 54 -8 24 -10" fill="none" stroke="#b3cbd1" strokeWidth={8} />
          <Round at={[0, 0]} r={[24, 32]} h={42} tone="white" />
          <ellipse cy={-42} rx={28} ry={15} fill="#8fb0b8" />
          {fill > 0 && <ellipse cy={mix(-32, -39, fill)} rx={mix(20, 27, fill)} ry={mix(10, 14, fill)} fill={`color-mix(in srgb, #a4451c ${mix(25, 100, dark)}%, #b5dcff)`} />}
          <g transform={`translate(0 ${mix(-150, 0, ease(t, bag, 0.7))})`} opacity={ease(t, bag, 0.3)}>
            <path d="M-8 -40C-14 -54 -30 -52 -34 -40" stroke="#fff" strokeWidth={1.6} fill="none" />
            <rect x={-42} y={-41} width={15} height={17} rx={2} fill="#ffd04d" />
          </g>
          {t > wait && [0, 1, 2].map((i) => steam(0, -52, ease(t, wait), i))}
        </g>
      </g>
      {computer > 0 && <g opacity={computer} transform={`translate(0 ${(1 - computer) * 30})`}><Island landmark="monitor" seed={3} /></g>}
    </svg>
  );
}

// ---------- The robot ----------

type Move = 'forward' | 'left' | 'right';
const program: Move[] = ['forward', 'forward', 'right', 'forward', 'forward', 'left', 'forward'];
const swapped: Move[] = ['forward', 'right', 'forward', 'forward', 'forward', 'left', 'forward'];
const moves: Record<Move, { icon: IconName; text: Localized }> = {
  forward: { icon: 'up', text: { en: 'Move forward', ar: 'تقدّم' } },
  left: { icon: 'left', text: { en: 'Turn left', ar: 'استدر يسارًا' } },
  right: { icon: 'right', text: { en: 'Turn right', ar: 'استدر يمينًا' } },
};

/** Seconds for each instruction. */
const PACE = 0.72;
const SIZE = 5;
const TILE = 34;
const GOAL = [2, 1] as const;
const runStart = (m: Version, id: string) => m.end(id) + 0.45;

/** Where the robot is after some of the steps, with part of a step in progress. */
function robotAt(steps: Move[], done: number) {
  let [a, b, turn] = [0, SIZE - 1, 0];
  steps.forEach((move, i) => {
    const part = glide(done, i, 0.8);
    if (move === 'left') turn -= part;
    if (move === 'right') turn += part;
    if (move === 'forward') {
      a += Math.round(Math.sin((turn * Math.PI) / 2)) * part;
      b -= Math.round(Math.cos((turn * Math.PI) / 2)) * part;
    }
  });
  return { a, b, turn };
}

function Robot(m: Moment) {
  const { t } = m;
  const [first, second] = [runStart(m, 'run'), runStart(m, 'swap')];
  const change = m.start('swap') + 0.9;
  const again = t > m.start('swap') - 0.2;
  const steps = t > change + 0.6 ? swapped : program;
  const done = again ? (t - second) / PACE : (t - first) / PACE;
  const back = glide(t, m.start('swap') - 0.1, 0.8);
  const ran = robotAt(program, Math.min(program.length, Math.max(0, (t - first) / PACE)));
  const now = robotAt(swapped, Math.min(program.length, Math.max(0, done)));
  const robot = !again ? ran : back < 1 ? { a: mix(ran.a, 0, back), b: mix(ran.b, SIZE - 1, back), turn: 0 } : now;
  const line = done >= 0 && done < program.length ? Math.floor(done) : -1;
  const won = !again && t > m.start('reached');
  const lost = again && t > m.start('order');
  const writing = m.start('goal') + 1.2;
  const swapping = glide(t, change, 0.6);

  return (
    <div className="split">
      <Board robot={robot} hop={Math.abs(Math.sin(t * 6)) * (won && t < m.start('reached') + 1.6 ? 9 : 0)} flag={ease(t, m.start('goal') + 0.6)} good={won} />
      <div className="program">
        {t < writing ? (
          <ul className="three">
            {(['forward', 'left', 'right'] as const).map((move, i) => (
              <li key={move} style={{ opacity: ease(t, m.start('robot') + 0.8, 0.5) * mix(0.25, 1, ease(t, m.start('three') + i * 0.75, 0.4)) }}><Icon name={moves[move].icon} size={56} /> {moves[move].text[m.lang]}</li>
            ))}
          </ul>
        ) : (
          <ol>
            {steps.map((move, i) => {
              // Lines 2 and 3 trade places.
              const slide = t > change + 0.6 ? 0 : i === 1 ? swapping : i === 2 ? -swapping : 0;
              const marked = t > change && t < second && (i === 1 || i === 2);
              return (
                <li key={i} className={i === line ? 'active' : marked ? 'marked' : undefined} style={{ opacity: ease(t, writing + i * 0.16, 0.35), transform: `translateY(${slide * 84}px)` }}>
                  <b>{i + 1}</b> <Icon name={moves[move].icon} size={34} /> {moves[move].text[m.lang]}
                </li>
              );
            })}
          </ol>
        )}
      </div>
      {lost && <Stamp t={t} m={m} />}
    </div>
  );
}

function Stamp({ t, m }: { t: number; m: Moment }) {
  const text: Localized = { en: 'Order matters', ar: 'الترتيب مهم' };
  return <Show t={t} at={m.start('order') + (m.end('order') - m.start('order')) * 0.62} style={{ position: 'absolute', insetBlockStart: 10, insetInlineStart: 0, width: '50%' }}><p className="stamp"><span>{text[m.lang]}</span></p></Show>;
}

function Board({ robot, hop, flag, good }: { robot: { a: number; b: number; turn: number }; hop: number; flag: number; good: boolean }) {
  const center = (a: number, b: number) => project((a + 0.5) * TILE, (b + 0.5) * TILE);
  const [x, y] = center(robot.a, robot.b);
  const [goalX, goalY] = center(...GOAL);
  const angle = (robot.turn * Math.PI) / 2;
  const nose = (reach: number, side: number) => project(Math.sin(angle) * reach + Math.cos(angle) * side, -Math.cos(angle) * reach + Math.sin(angle) * side).join(' ');
  const pole = (
    <g transform={`translate(${goalX} ${goalY - (1 - flag) * 60})`} opacity={flag}>
      <path d="M0 0V-44" stroke="#fff" strokeWidth={3} strokeLinecap="round" />
      <path d="M2-44L26-35 2-26Z" fill="#ff7d5c" />
    </g>
  );
  const inFront = GOAL[0] + GOAL[1] > robot.a + robot.b;
  return (
    <svg viewBox="-165 -60 330 260" width={980} overflow="visible">
      <Box at={[-4, -4, -12]} size={[SIZE * TILE + 8, SIZE * TILE + 8, 12]} tone="wood" />
      {Array.from({ length: SIZE * SIZE }, (_, i) => {
        const [a, b] = [i % SIZE, Math.floor(i / SIZE)];
        const corner = (da: number, db: number) => project((a + da) * TILE, (b + db) * TILE).join();
        const goal = good && a === GOAL[0] && b === GOAL[1];
        return <polygon key={i} points={[corner(0, 0), corner(1, 0), corner(1, 1), corner(0, 1)].join(' ')} fill={goal ? '#ffd04d' : (a + b) % 2 ? '#8edd9b' : '#6cc98a'} />;
      })}
      {!inFront && pole}
      <g transform={`translate(${x} ${y})`}>
        <ellipse rx={17} ry={9} fill="#0b3b3a" opacity={0.3} />
        <path d={`M${nose(25, 0)}L${nose(15, 8)}L${nose(15, -8)}Z`} fill="#fff" />
        <g transform={`translate(0 ${-hop})`}>
          <Box at={[-10, -10, 3]} size={[20, 20, 16]} tone="coral" left={<rect x={4} y={5} width={12} height={5} rx={1} fill="#7a2c14" />} />
          <Box at={[-8, -8, 21]} size={[16, 16, 13]} tone="white" left={<><circle cx={5} cy={6} r={2} fill="#0b2935" /><circle cx={11} cy={6} r={2} fill="#0b2935" /></>} />
          <path d="M0-37V-45" stroke="#e6f1f2" strokeWidth={2} />
          <circle cy={-47} r={3.5} fill="#ffd04d" />
        </g>
      </g>
      {inFront && pole}
    </svg>
  );
}

// ---------- Real code, and a bug ----------

const fixed = (m: Version) => m.end('everyday') - 0.5;

function Code(m: Moment) {
  const { t } = m;
  const starts = ['line1', 'line2', 'line3', 'line4'].map(m.start);
  const changed = m.start('plus') + (m.end('plus') - m.start('plus')) * 0.45;
  const wrong = t > changed && t < fixed(m);
  const again = wrong && t > m.start('wrong') - 0.3;
  const total = wrong ? 23 : 60;
  const active = t > m.start('plus') ? (wrong ? 2 : -1) : starts.filter((s) => t >= s).length - 1;
  const K = ({ children }: { children: string }) => <span className="c-coral">{children}</span>;
  const N = ({ children }: { children: string }) => <span className="c-sun">{children}</span>;
  const lines = [
    <><K>let</K> price = <N>20</N>;</>,
    <><K>let</K> quantity = <N>3</N>;</>,
    <><K>let</K> total = price <span className={wrong ? 'sign bad-sign' : 'sign'} style={{ scale: 1 + 0.5 * Math.sin(Math.PI * glide(t, changed, 0.5)) }}>{wrong ? '+' : '*'}</span> quantity;</>,
    <>console.<span className="c-aqua">log</span>(total);</>,
  ];
  const output = wrong ? again : t > starts[3] + (m.end('line4') - starts[3]) * 0.6;
  const labels: Localized = { en: 'What the program shows', ar: 'ما يعرضه البرنامج' };
  return (
    <div className="split code-scene">
      <div>
        <div className="sheet" dir="ltr">
          {lines.map((line, i) => (
            <div key={i} className={i === active ? 'active' : undefined} style={{ opacity: ease(t, m.start('language') + 0.6 + i * 0.25, 0.4) }}>
              <i>{i + 1}</i>{line}
            </div>
          ))}
          {t > m.start('bug') - 0.2 && wrong && <Bug t={t} at={m.start('bug')} leave={fixed(m) - 0.7} />}
        </div>
        <div className="output" style={{ opacity: ease(t, m.start('language') + 1.6, 0.4) }}>
          <span>{labels[m.lang]}</span>
          <strong className={wrong ? 'bad' : undefined} style={{ opacity: output ? 1 : 0 }}>{total}</strong>
        </div>
      </div>
      <div className="boxes" dir="ltr">
        <Value name="price" value="20" tone="coral" show={ease(t, starts[0] + 0.5, 0.6)} />
        <Value name="quantity" value="3" tone="aqua" show={ease(t, starts[1] + 0.5, 0.6)} />
        <Value name="total" value={String(total)} tone={wrong ? 'pink' : 'sun'} show={ease(t, starts[2] + 0.7, 0.6)} />
      </div>
    </div>
  );
}

/** A named box with a number on it: a variable. */
function Value({ name, value, tone, show }: { name: string; value: string; tone: 'coral' | 'aqua' | 'sun' | 'pink'; show: number }) {
  return (
    <svg viewBox="-60 -72 120 130" width={225} overflow="visible" opacity={show}>
      <g transform={`translate(0 ${(1 - show) * -60})`}>
        <ellipse cy={26} rx={52} ry={26} fill="#04161d" opacity={0.35} />
        <Box at={[-26, -26]} size={[52, 52, 44]} tone={tone} left={<text x={26} y={32} fontSize={28} fontWeight={800} textAnchor="middle" fill="#2b1c00" fontFamily="JetBrains Mono Variable">{value}</text>} />
        <text y={54} fontSize={15} fontWeight={700} textAnchor="middle" fill="var(--ink)" fontFamily="JetBrains Mono Variable">{name}</text>
      </g>
    </svg>
  );
}

function Bug({ t, at, leave }: { t: number; at: number; leave: number }) {
  const come = glide(t, at, 1.1);
  const go = glide(t, leave, 0.7);
  const walk = Math.sin(t * 16) * (come < 1 || go > 0 ? 5 : 0.8);
  return (
    <svg className="bug" viewBox="-60 -50 120 100" width={150} style={{ transform: `translate(${mix(560, 0, come) + go * 700}px, ${Math.sin(t * 8) * 2}px)` }}>
      <g stroke="#2b0c04" strokeWidth={6} strokeLinecap="round" fill="none">
        {[-22, 0, 22].map((x, i) => <path key={x} d={`M${x} 14l${(i % 2 ? -walk : walk) - 6} 22M${x} -14l${(i % 2 ? walk : -walk) - 6} -22`} />)}
        <path d="M-40 -8q-14 -4 -16 -18M-40 8q-14 4 -16 18" />
      </g>
      <ellipse rx={38} ry={25} fill="#ff7d5c" stroke="#04161d" strokeWidth={3} />
      <path d="M-14 0H38M-14 -23V23" stroke="#a93614" strokeWidth={4} />
      <circle cx={-28} r={17} fill="#7a2c14" />
      <circle cx={-34} cy={-7} r={4} fill="#fff" /><circle cx={-34} cy={7} r={4} fill="#fff" />
      <g fill="#a93614"><circle cx={6} cy={-12} r={5} /><circle cx={22} cy={-9} r={4} /><circle cx={6} cy={12} r={5} /><circle cx={22} cy={9} r={4} /></g>
    </svg>
  );
}

// ---------- What to remember ----------

const points: Localized[] = [
  { en: 'A program is a list of instructions', ar: 'البرنامج قائمة من التعليمات' },
  { en: 'Order matters', ar: 'الترتيب مهم' },
  { en: 'The computer does exactly what you write', ar: 'الحاسوب ينفّذ ما تكتبه بالضبط' },
];

function Summary(m: Moment) {
  const leave = m.start('turn') - 0.35;
  const remember: Localized = { en: 'Remember', ar: 'تذكّر' };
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
            <svg viewBox="0 0 260 215" width={640} overflow="visible"><g transform="translate(130 125)"><Island landmark="blocks" seed={5} /></g></svg>
            <h1>{turn[m.lang]}</h1>
            <Logo />
          </Show>
        </div>
      )}
    </>
  );
}
