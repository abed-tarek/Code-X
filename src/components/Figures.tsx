import { useState } from 'react';
import { Box, project } from '../art/iso';
import { Landmark } from '../art/landmarks';
import { useI18n } from '../i18n';
import type { StringKey } from '../i18n/strings';
import { Icon, type IconName } from './Icon';
import { Journey } from './Journey';
import { moved, OrderList } from './OrderList';

// ---------- The robot and its program ----------

type Move = 'forward' | 'left' | 'right';

const moveText: Record<Move, { text: StringKey; icon: IconName }> = {
  forward: { text: 'robotForward', icon: 'up' },
  left: { text: 'robotLeft', icon: 'left' },
  right: { text: 'robotRight', icon: 'right' },
};

const SIZE = 5;
const TILE = 34;
const GOAL = { a: 2, b: 1 };
// Clockwise from "up the board".
const headings = [[0, -1], [1, 0], [0, 1], [-1, 0]] as const;

const firstProgram: { id: string; move: Move }[] = (
  ['forward', 'forward', 'right', 'forward', 'forward', 'left', 'forward'] as const
).map((move, i) => ({ id: String(i), move }));

export function runProgram(moves: Move[]) {
  let [a, b, heading] = [0, SIZE - 1, 0];
  for (const move of moves) {
    if (move === 'left') heading = (heading + 3) % 4;
    if (move === 'right') heading = (heading + 1) % 4;
    if (move === 'forward') {
      const clamp = (n: number) => Math.min(SIZE - 1, Math.max(0, n));
      a = clamp(a + headings[heading][0]);
      b = clamp(b + headings[heading][1]);
    }
  }
  return { a, b, heading };
}

export function RobotFigure() {
  const { t } = useI18n();
  const [program, setProgram] = useState(firstProgram);
  const [step, setStep] = useState(0);
  const robot = runProgram(program.slice(0, step).map((line) => line.move));
  const ended = step === program.length;
  const reached = robot.a === GOAL.a && robot.b === GOAL.b;
  const status = step === 0 ? t('robotReady') : !ended ? t('robotRunning', { n: step, total: program.length }) : t(reached ? 'robotReached' : 'robotMissed');

  const center = (a: number, b: number) => project((a + 0.5) * TILE, (b + 0.5) * TILE);
  const [x, y] = center(robot.a, robot.b);
  const [goalX, goalY] = center(GOAL.a, GOAL.b);
  const [da, db] = headings[robot.heading];
  const [noseX, noseY] = project(da * 15, db * 15);
  // The flag stands behind the robot unless the robot is further up the board.
  const goalInFront = GOAL.a + GOAL.b > robot.a + robot.b;

  const flag = (
    <g transform={`translate(${goalX} ${goalY})`}>
      <path d="M0 0V-44" stroke="#fff" strokeWidth={3} strokeLinecap="round" />
      <path d="M2-44L26-35 2-26Z" fill="#ff7d5c" />
    </g>
  );

  return (
    <figure className="figure robot">
      <div className="robot-board">
        <svg viewBox="-160 -50 320 240" role="img" aria-label={t('robotBoard')}>
          <Box at={[-4, -4, -12]} size={[SIZE * TILE + 8, SIZE * TILE + 8, 12]} tone="wood" />
          {Array.from({ length: SIZE * SIZE }, (_, i) => {
            const [a, b] = [i % SIZE, Math.floor(i / SIZE)];
            const corner = (da2: number, db2: number) => project((a + da2) * TILE, (b + db2) * TILE).join();
            return <polygon key={i} points={[corner(0, 0), corner(1, 0), corner(1, 1), corner(0, 1)].join(' ')} fill={(a + b) % 2 ? '#8edd9b' : '#6cc98a'} />;
          })}
          {!goalInFront && flag}
          <g className="robot-body" style={{ transform: `translate(${x}px, ${y}px)` }}>
            <ellipse rx={17} ry={9} fill="#0b3b3a" opacity={0.3} />
            <path d={`M${noseX * 1.6} ${noseY * 1.6}L${noseX - noseY * 0.9} ${noseY + noseX * 0.3}L${noseX + noseY * 0.9} ${noseY - noseX * 0.3}Z`} fill="#fff" />
            <Box at={[-10, -10, 3]} size={[20, 20, 16]} tone="coral" left={<rect x={4} y={5} width={12} height={5} rx={1} fill="#7a2c14" />} />
            <Box at={[-8, -8, 21]} size={[16, 16, 13]} tone="white" left={<><circle cx={5} cy={6} r={2} fill="#0b2935" /><circle cx={11} cy={6} r={2} fill="#0b2935" /></>} />
            <path d="M0-37V-45" stroke="#e6f1f2" strokeWidth={2} />
            <circle cy={-47} r={3.5} fill="#ffd04d" />
          </g>
          {goalInFront && flag}
        </svg>
        <p role="status" className={ended ? (reached ? 'good' : 'bad') : undefined}>{status}</p>
      </div>
      <div>
        <h3>{t('robotProgram')}</h3>
        <OrderList
          items={program.map(({ id, move }, i) => ({
            id,
            label: t(moveText[move].text),
            className: i === step - 1 ? 'active' : undefined,
            content: (
              <>
                <Icon name={moveText[move].icon} size={18} /> {t(moveText[move].text)}
              </>
            ),
          }))}
          onMove={(from, to) => {
            setProgram(moved(program, from, to));
            setStep(0);
          }}
        />
        <div className="actions">
          <button type="button" className="button" onClick={() => setStep(step + 1)} disabled={ended}>
            {t('robotStep')}
          </button>
          <button type="button" className="button quiet" onClick={() => setStep(0)} disabled={step === 0}>
            {t('robotReset')}
          </button>
        </div>
      </div>
    </figure>
  );
}

// ---------- One request across the internet ----------

const spots = { you: [110, 210], dns: [330, 90], server: [550, 210] } as const;
const requestSteps: { text: StringKey; at: keyof typeof spots }[] = [
  { text: 'request1', at: 'you' },
  { text: 'request2', at: 'dns' },
  { text: 'request3', at: 'you' },
  { text: 'request4', at: 'server' },
  { text: 'request5', at: 'you' },
];

export function RequestFigure() {
  const { t } = useI18n();
  return (
    <Journey viewBox="0 0 660 290" steps={requestSteps.map((step) => step.text)}>
      {(step) => {
        const { at } = requestSteps[step];
        const [x, y] = spots[at];
        return (
          <>
            <g fill="none" stroke="var(--route)" strokeWidth={5} strokeLinecap="round" strokeDasharray="1 14">
              <path className={step === 1 || step === 2 ? 'lit' : undefined} d="M150 160L290 85" />
              <path className={step >= 3 ? 'lit' : undefined} d="M180 215H480" />
            </g>
            <g transform={`translate(${spots.you[0]} ${spots.you[1]}) scale(.95)`}><Landmark name="monitor" /></g>
            <g transform={`translate(${spots.dns[0]} ${spots.dns[1]})`}>
              <Box at={[-24, -20]} size={[48, 36, 12]} tone="pink" />
              <Box at={[-24, -20, 12]} size={[48, 36, 12]} tone="sun" />
              <Box at={[-24, -20, 24]} size={[48, 36, 12]} tone="sky" />
            </g>
            <g transform={`translate(${spots.server[0]} ${spots.server[1]}) scale(.95)`}><Landmark name="servers" /></g>
            <g className="figure-labels" textAnchor="middle">
              <text x={spots.you[0]} y={276}>{t('requestYou')}</text>
              <text x={spots.dns[0]} y={148}>DNS</text>
              <text x={spots.server[0]} y={276}>{t('requestServer')}</text>
            </g>
            <g className="packet" style={{ transform: `translate(${x}px, ${y - (at === 'dns' ? 52 : 98)}px)` }}>
              <rect x={-19} y={-13} width={38} height={26} rx={4} fill="#ff7d5c" stroke="#fff" strokeWidth={3} />
              <path d="M-17-10L0 3 17-10" fill="none" stroke="#fff" strokeWidth={3} />
            </g>
          </>
        );
      }}
    </Journey>
  );
}

// ---------- Opening a photo inside the computer ----------

const parts = { storage: [105, 205], memory: [330, 205], processor: [555, 205] } as const;
const photoSteps: { text: StringKey; at: (keyof typeof parts)[] }[] = [
  { text: 'photo1', at: ['storage'] },
  { text: 'photo2', at: ['storage', 'memory'] },
  { text: 'photo3', at: ['memory', 'processor'] },
  { text: 'photo4', at: ['processor'] },
  { text: 'photo5', at: ['storage'] },
];

export function PhotoFigure() {
  const { t } = useI18n();
  return (
    <Journey viewBox="0 0 660 290" steps={photoSteps.map((step) => step.text)}>
      {(step) => {
        const { at } = photoSteps[step];
        return (
          <>
            <g fill="none" stroke="var(--route)" strokeWidth={5} strokeLinecap="round" strokeDasharray="1 14">
              <path className={step === 1 ? 'lit' : undefined} d="M170 205H262" />
              <path className={step === 2 ? 'lit' : undefined} d="M398 205H480" />
            </g>
            <g transform={`translate(${parts.storage[0]} ${parts.storage[1]})`}>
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
            <g transform={`translate(${parts.memory[0]} ${parts.memory[1]})`}>
              <Box at={[-52, -36]} size={[104, 70, 8]} tone="sky" />
              {[-42, -10, 22].map((a) => <Box key={a} at={[a, -26, 8]} size={[22, 48, 5]} tone="white" />)}
            </g>
            <g transform={`translate(${parts.processor[0]} ${parts.processor[1]})`}><Landmark name="chip" /></g>
            <g className="figure-labels" textAnchor="middle">
              <text x={parts.storage[0]} y={276}>{t('partStorage')}</text>
              <text x={parts.memory[0]} y={276}>{t('partMemory')}</text>
              <text x={parts.processor[0]} y={276}>{t('partProcessor')}</text>
            </g>
            {/* The storage copy never leaves: loading makes another one. */}
            {(['storage', 'memory', 'processor'] as const).map((part) => (
              <g key={part} className="photo" opacity={at.includes(part) ? 1 : 0} transform={`translate(${parts[part][0]} ${part === 'storage' ? 76 : 128})`}>
                <rect x={-27} y={-21} width={54} height={42} rx={4} fill="#fff" />
                <rect x={-22} y={-16} width={44} height={32} fill="#73b6f5" />
                <circle cx={11} cy={-7} r={5} fill="#ffd04d" />
                <path d="M-22 16V8L-9-4 2 7 8 2 22 13V16Z" fill="#4fb872" />
              </g>
            ))}
          </>
        );
      }}
    </Journey>
  );
}

// ---------- The parts of an element ----------

export function TagFigure() {
  const { t } = useI18n();
  return (
    <figure className="figure tag">
      <div className="tag-parts" dir="ltr">
        <span className="c-coral"><code>{'<h1>'}</code><small dir="auto">{t('tagOpen')}</small></span>
        <span className="c-sun"><code>Hello</code><small dir="auto">{t('tagContent')}</small></span>
        <span className="c-aqua"><code>{'</h1>'}</code><small dir="auto">{t('tagClose')}</small></span>
      </div>
      <figcaption>{t('tagElement')}</figcaption>
    </figure>
  );
}
