import type { ReactNode } from 'react';
import { Box, Roof, Round, Tree, project, tones, type ToneName } from './iso';

// One building for each stage or career. The ground point (0,0) is the middle
// of the island, and each drawing stays within about 60 units of it.

const glow = '#ffe79a';

const Sign = ({ x, y, size, children, fill = '#fff' }: { x: number; y: number; size: number; children: string; fill?: string }) => (
  <text x={x} y={y} fontSize={size} fill={fill} fontFamily="JetBrains Mono Variable, monospace" fontWeight={700} textAnchor="middle" direction="ltr">
    {children}
  </text>
);

const Windows = ({ cols, rows, w = 6, h = 8, gap = 6, x = 6, y = 7 }: { cols: number; rows: number; w?: number; h?: number; gap?: number; x?: number; y?: number }) => (
  <>
    {Array.from({ length: cols * rows }, (_, i) => (
      <rect key={i} x={x + (i % cols) * (w + gap)} y={y + Math.floor(i / cols) * (h + gap)} width={w} height={h} rx={1} fill={glow} />
    ))}
  </>
);

const House = ({ at, tone, h = 26, roof }: { at: [number, number]; tone: ToneName; h?: number; roof: ToneName }) => (
  <g>
    <Box
      at={at}
      size={[30, 26, h]}
      tone={tone}
      left={
        <>
          <rect x={4} y={7} width={7} height={8} rx={1} fill={glow} />
          <rect x={17} y={h - 16} width={8} height={16} rx={1} fill="#4a2a24" />
        </>
      }
      right={<rect x={9} y={8} width={8} height={9} rx={1} fill={glow} />}
    />
    <Roof at={[at[0], at[1], h]} size={[30, 26, 17]} tone={roof} wall={tone} />
  </g>
);

const Rack = ({ at, h }: { at: [number, number]; h: number }) => (
  <Box
    at={at}
    size={[24, 26, h]}
    tone="slate"
    left={Array.from({ length: Math.floor((h - 6) / 9) }, (_, i) => (
      <g key={i}>
        <rect x={3} y={5 + i * 9} width={18} height={6} rx={1} fill="#0b2935" />
        <rect x={5} y={7 + i * 9} width={8} height={2} fill="#4cd9c5" />
        <circle cx={18} cy={8 + i * 9} r={1.3} fill={i % 3 ? '#4cd9c5' : '#ff7d5c'} />
      </g>
    ))}
    right={Array.from({ length: 4 }, (_, i) => <rect key={i} x={5} y={8 + i * 5} width={16} height={2} fill="#0b2935" opacity={0.5} />)}
  />
);

const Tower = ({ at, h, tone }: { at: [number, number]; h: number; tone: ToneName }) => (
  <g>
    <Box at={at} size={[18, 18, h]} tone={tone} left={<rect x={7} y={12} width={5} height={10} rx={2.5} fill={glow} />} />
    {([[0, 0], [12, 0], [0, 12], [12, 12]] as const).map(([a, b]) => (
      <Box key={`${a}-${b}`} at={[at[0] + a, at[1] + b, h]} size={[6, 6, 6]} tone={tone} />
    ))}
  </g>
);

const Castle = ({ tone, emblem }: { tone: ToneName; emblem: ReactNode }) => (
  <g>
    <Tower at={[-36, -36]} h={52} tone={tone} />
    <Box at={[-18, -34]} size={[40, 14, 30]} tone={tone} />
    <Box at={[-34, -18]} size={[14, 40, 30]} tone={tone} />
    <Tower at={[18, -36]} h={44} tone={tone} />
    <Tower at={[-36, 18]} h={44} tone={tone} />
    <Box at={[22, -18]} size={[12, 38, 30]} tone={tone} />
    <Box at={[-18, 20]} size={[38, 14, 34]} tone={tone} left={emblem} />
    <Tower at={[20, 18]} h={48} tone={tone} />
  </g>
);

const Flag = ({ at, tone }: { at: [number, number, number]; tone: ToneName }) => {
  const [x, y] = project(...at);
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 0V-26" stroke="#fff" strokeWidth={2} />
      <path d="M1-26C8-30 13-22 22-26V-14C13-10 8-18 1-14Z" fill={tones[tone][1]} />
    </g>
  );
};

const landmarks = {
  monitor: (
    <g>
      <Tree at={[-46, -8]} s={0.9} />
      <Box at={[-26, -30]} size={[24, 20, 4]} tone="slate" />
      <Box at={[-18, -24]} size={[8, 6, 14]} tone="slate" />
      <Box
        at={[-46, -20, 12]}
        size={[70, 7, 52]}
        tone="white"
        left={
          <>
            <rect x={4} y={4} width={62} height={42} rx={2} fill="#0b2935" />
            {[['#ff8fb8', 24, 0], ['#4cd9c5', 34, 6], ['#ffd04d', 22, 6], ['#73b6f5', 30, 12], ['#4cd9c5', 16, 0]].map(([fill, w, x], i) => (
              <rect key={i} x={10 + Number(x)} y={10 + i * 7} width={w} height={3} rx={1.5} fill={String(fill)} />
            ))}
          </>
        }
      />
      <Box
        at={[-28, 14]}
        size={[50, 18, 4]}
        tone="white"
        top={Array.from({ length: 24 }, (_, i) => <rect key={i} x={3 + (i % 8) * 5.7} y={3 + Math.floor(i / 8) * 4.6} width={4.2} height={3.2} rx={0.8} fill={i === 11 ? '#ff7d5c' : '#8fb0b8'} />)}
      />
      <Box at={[32, 14]} size={[9, 13, 4]} tone="coral" />
    </g>
  ),
  workshop: (
    <g>
      <Tree at={[-44, -20]} />
      <Box
        at={[-30, -24]}
        size={[52, 40, 34]}
        tone="wood"
        left={
          <>
            <rect x={6} y={7} width={28} height={18} rx={2} fill="#0b2935" />
            <Sign x={19} y={20} size={12} fill="#4cd9c5">{'>_'}</Sign>
            <rect x={39} y={12} width={9} height={22} rx={1} fill="#5c3519" />
          </>
        }
        right={<Windows cols={2} rows={1} w={9} h={11} x={7} y={10} />}
      />
      <Roof at={[-30, -24, 34]} size={[52, 40, 24]} tone="aqua" wall="wood" />
      <Box at={[-6, 30]} size={[24, 12, 9]} tone="wood" />
      <Box at={[0, 33, 9]} size={[14, 5, 3]} tone="slate" />
    </g>
  ),
  blocks: (
    <g>
      <Tree at={[-46, 0]} s={0.85} />
      <Box at={[-30, -34]} size={[28, 28, 28]} tone="sky" />
      <Box at={[2, -34]} size={[28, 28, 28]} tone="pink" right={<Sign x={14} y={20} size={17}>;</Sign>} />
      <Box at={[-14, -34, 28]} size={[28, 28, 28]} tone="sun" left={<Sign x={14} y={20} size={16}>{'{}'}</Sign>} right={<Sign x={14} y={20} size={17}>=</Sign>} />
      <Box at={[-30, -2]} size={[28, 28, 28]} tone="coral" left={<Sign x={14} y={20} size={17}>if</Sign>} />
      <Box at={[2, -2]} size={[28, 28, 28]} tone="aqua" left={<Sign x={14} y={20} size={17}>+</Sign>} right={<Sign x={14} y={20} size={15}>()</Sign>} />
      <Box at={[-34, 36]} size={[14, 14, 14]} tone="sun" />
    </g>
  ),
  frame: (
    <g>
      <Box
        at={[-34, -28]}
        size={[64, 48, 26]}
        tone="white"
        left={
          <>
            <rect x={6} y={6} width={22} height={5} rx={1} fill="#ff7d5c" />
            <rect x={6} y={14} width={52} height={3} fill="#8fb0b8" />
            <rect x={6} y={19} width={40} height={3} fill="#8fb0b8" />
          </>
        }
        right={<Windows cols={3} rows={1} w={9} h={11} gap={5} x={6} y={8} />}
      />
      <g fill="none" stroke="#ffd04d" strokeWidth={2.4} strokeLinejoin="round" strokeLinecap="round">
        {[26, 52, 76].map((c) => (
          <polygon key={c} points={[[-34, -28], [30, -28], [30, 20], [-34, 20]].map(([a, b]) => project(a, b, c).join()).join(' ')} />
        ))}
        {[[-34, -28], [-2, -28], [30, -28], [30, -4], [30, 20], [-2, 20], [-34, 20], [-34, -4]].map(([a, b]) => {
          const [x, y] = project(a, b, 26);
          return <path key={`${a}${b}`} d={`M${x} ${y}V${y - 50}`} />;
        })}
      </g>
      <Box at={[-30, 13, 40]} size={[56, 4, 24]} tone="coral" left={<Sign x={28} y={18} size={18}>{'</>'}</Sign>} />
      <Box at={[-6, 34]} size={[20, 10, 8]} tone="wood" />
    </g>
  ),
  houses: (
    <g>
      <House at={[-40, -36]} tone="aqua" roof="coral" h={30} />
      <House at={[4, -38]} tone="sun" roof="sky" h={38} />
      <Tree at={[-42, 10]} s={0.9} />
      <House at={[-16, 6]} tone="pink" roof="white" h={26} />
      <Tree at={[36, 6]} s={0.85} tone="sun" />
      <Box at={[24, 28]} size={[8, 8, 9]} tone="coral" />
    </g>
  ),
  windmill: (
    <g>
      <Tree at={[-40, 6]} />
      <Box at={[-22, -22]} size={[42, 42, 10]} tone="wood" />
      <Round at={[0, 0, 10]} r={[21, 14]} h={56} tone="white" />
      <Round at={[0, 0, 66]} r={[17, 3]} h={18} tone="coral" />
      <path d="M-6 0V-13A6 6 0 0 1 6-13V0Z" fill="#5c3519" transform="translate(-3 1)" />
      <g transform="translate(-3 -58)">
        <g className="spin">
          {[0, 90, 180, 270].map((turn) => (
            <g key={turn} transform={`rotate(${turn + 20})`}>
              <path d="M0 0V-46" stroke="#8a5a31" strokeWidth={3} />
              <path d="M1-14H14V-46H1Z" fill="#ffd04d" />
              <path d="M1-25H14M1-35H14" stroke="#dd9f22" strokeWidth={1.5} />
            </g>
          ))}
        </g>
        <circle r={4.5} fill="#ff7d5c" />
      </g>
    </g>
  ),
  branches: (
    <g>
      <ellipse cx={6} cy={6} rx={34} ry={14} fill="#0b3b3a" opacity={0.25} />
      <g fill="none" stroke="#8a5a31" strokeLinecap="round">
        <path d="M0 6V-30" strokeWidth={11} />
        <path d="M0-26C0-46-30-40-34-66" strokeWidth={7} />
        <path d="M0-26C0-50 30-46 34-74" strokeWidth={7} />
        <path d="M0-28V-92" strokeWidth={7} />
        <path d="M24-52C34-52 44-46 50-50" strokeWidth={5} />
      </g>
      {([[-34, -70, 17, 'leaf'], [34, -78, 17, 'aqua'], [0, -98, 20, 'leaf'], [52, -52, 11, 'sun'], [-14, -44, 8, 'coral']] as const).map(([x, y, r, tone]) => (
        <g key={x}>
          <circle cx={x} cy={y} r={r} fill={tones[tone][2]} />
          <circle cx={x - r * 0.1} cy={y - r * 0.1} r={r * 0.88} fill={tones[tone][1]} />
          <circle cx={x - r * 0.3} cy={y - r * 0.32} r={r * 0.35} fill={tones[tone][0]} />
        </g>
      ))}
    </g>
  ),
  citadel: (
    <g>
      <Castle tone="sky" emblem={<Sign x={19} y={24} size={18}>TS</Sign>} />
      <Flag at={[29, 27, 52]} tone="sun" />
    </g>
  ),
  fortress: (
    <g>
      <Castle
        tone="white"
        emblem={
          <g transform="translate(19 5)">
            <path d="M0 0L11 4V12C11 19 6 23 0 26-6 23-11 19-11 12V4Z" fill="#ff7d5c" />
            <path d="M-4 11V8A4 4 0 0 1 4 8V11" fill="none" stroke="#fff" strokeWidth={2.2} />
            <rect x={-6} y={11} width={12} height={8} rx={1.5} fill="#fff" />
          </g>
        }
      />
      <Flag at={[29, 27, 52]} tone="coral" />
    </g>
  ),
  observatory: (
    <g>
      <Tree at={[-46, 0]} s={0.9} />
      <Round at={[0, 0]} r={[38, 36]} h={30} tone="white" />
      <path d="M-34-30A34 34 0 0 1 34-30 34 18 0 0 1-34-30Z" fill="#4cd9c5" />
      <path d="M8-13C24-15 34-22 34-30A34 34 0 0 0 0-64C16-54 18-30 8-13Z" fill="#219a8c" />
      <path d="M-13-61L-3-64-1-14-14-15Z" fill="#0b2935" />
      <g transform="translate(-16 -66) rotate(-38)">
        <rect x={-6} y={-30} width={14} height={36} rx={2} fill="#e6f1f2" />
        <rect x={1} y={-30} width={7} height={36} fill="#b3cbd1" />
        <rect x={-8} y={-36} width={18} height={8} rx={2} fill="#ff7d5c" />
      </g>
      <g transform="translate(34 -88)" fill="none" stroke="#73b6f5" strokeWidth={2.5}>
        {[0, 60, 120].map((turn) => <ellipse key={turn} rx={24} ry={9} transform={`rotate(${turn})`} />)}
        <circle r={4.5} fill="#ffd04d" stroke="none" />
      </g>
      <path d="M-28 13V2A6 6 0 0 1-16 2V18Z" fill="#5c3519" />
    </g>
  ),
  beacon: (
    <g>
      <Tree at={[-44, 4]} s={0.9} />
      <Box at={[-24, -24]} size={[44, 44, 14]} tone="slate" left={<Windows cols={3} rows={1} w={7} h={5} x={6} y={4} />} />
      <Box
        at={[-17, -17, 14]}
        size={[32, 32, 66]}
        tone="aqua"
        left={
          <>
            <circle cx={16} cy={19} r={12} fill="#fff" />
            <path d="M10 19L15 24 23 13" fill="none" stroke="#219a8c" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
            <Windows cols={2} rows={2} w={7} h={9} x={6} y={36} />
          </>
        }
        right={<Windows cols={2} rows={4} w={7} h={9} x={6} y={8} />}
      />
      <Box at={[-21, -21, 80]} size={[40, 40, 5]} tone="white" />
      <Flag at={[0, 0, 85]} tone="coral" />
    </g>
  ),
  lighthouse: (
    <g>
      <linearGradient id="beam" gradientUnits="userSpaceOnUse" x1={0} y1={0} x2={-135} y2={0}>
        <stop stopColor="#ffe79a" stopOpacity={0.75} />
        <stop offset={1} stopColor="#ffe79a" stopOpacity={0} />
      </linearGradient>
      <path d="M0-96L-150-128V-68Z" fill="url(#beam)" />
      <Box at={[8, -34]} size={[30, 24, 20]} tone="white" right={<Windows cols={1} rows={1} w={8} h={8} x={8} y={6} />} />
      <Roof at={[8, -34, 20]} size={[30, 24, 14]} tone="sky" />
      <Round at={[0, 0]} r={[25, 24]} h={8} tone="slate" />
      <Round at={[0, 0, 8]} r={[20, 18]} h={20} tone="coral" />
      <Round at={[0, 0, 28]} r={[18, 16]} h={20} tone="white" />
      <Round at={[0, 0, 48]} r={[16, 14]} h={20} tone="coral" />
      <Round at={[0, 0, 68]} r={[14, 12.5]} h={14} tone="white" />
      <Round at={[0, 0, 82]} r={[18, 18]} h={4} tone="slate" />
      <Round at={[0, 0, 86]} r={[10, 10]} h={16} tone="sun" />
      <Round at={[0, 0, 102]} r={[14, 2]} h={13} tone="coral" />
      <Tree at={[-6, 40]} s={0.8} />
    </g>
  ),
  servers: (
    <g>
      <Box at={[-42, -34]} size={[84, 64, 5]} tone="white" />
      <g transform="translate(0 -5)">
        <Rack at={[-36, -28]} h={64} />
        <Rack at={[-8, -28]} h={76} />
        <Rack at={[20, -28]} h={56} />
        <Round at={[-20, 18]} r={[15, 15]} h={12} tone="coral" />
        <Round at={[-20, 18, 13]} r={[15, 15]} h={12} tone="sun" />
        <Round at={[-20, 18, 26]} r={[15, 15]} h={12} tone="coral" />
      </g>
    </g>
  ),
  phone: (
    <g>
      <Tree at={[-40, -24]} />
      <Box at={[-30, -12]} size={[56, 24, 8]} tone="wood" />
      <Box
        at={[-24, -6, 8]}
        size={[46, 9, 88]}
        tone="slate"
        left={
          <>
            <rect x={3} y={4} width={40} height={80} rx={4} fill="#eafaf7" />
            <rect x={16} y={6} width={14} height={3} rx={1.5} fill="#1b3e4c" />
            <rect x={7} y={14} width={32} height={18} rx={3} fill="#ff7d5c" />
            {['#4cd9c5', '#ffd04d', '#73b6f5', '#ff8fb8', '#4fb872', '#ff7d5c'].map((fill, i) => (
              <rect key={fill} x={7 + (i % 3) * 11.5} y={38 + Math.floor(i / 3) * 13} width={9} height={9} rx={2.5} fill={fill} />
            ))}
            <rect x={7} y={68} width={32} height={9} rx={4.5} fill="#219a8c" />
          </>
        }
      />
      <Box at={[24, 24]} size={[10, 10, 10]} tone="sun" />
    </g>
  ),
  bars: (
    <g>
      <Box at={[-42, -26]} size={[84, 52, 5]} tone="white" />
      <g transform="translate(0 -5)">
        <Box at={[-36, -10]} size={[15, 22, 24]} tone="sky" />
        <Box at={[-17, -10]} size={[15, 22, 42]} tone="aqua" />
        <Box at={[2, -10]} size={[15, 22, 34]} tone="pink" />
        <Box at={[21, -10]} size={[15, 22, 70]} tone="coral" />
      </g>
      <path d="M-30-44L-10-58 10-42 32-92" fill="none" stroke="#ffd04d" strokeWidth={3} strokeLinejoin="round" strokeLinecap="round" />
      {[[-30, -44], [-10, -58], [10, -42], [32, -92]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={5} fill="#fff" stroke="#ffd04d" strokeWidth={3} />)}
    </g>
  ),
  containers: (
    <g>
      <g fill="none" stroke="#dd9f22" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round">
        <path d="M-44-6V-104M-54-90H44M-44-104L30-90M-44-104L-54-90" />
        <path d="M22-88V-66" stroke="#b3cbd1" strokeWidth={2} />
      </g>
      <Box at={[-34, -20]} size={[56, 20, 20]} tone="aqua" left={<Ribs />} />
      <Box at={[-34, 2]} size={[56, 20, 20]} tone="sky" left={<Ribs />} />
      <Box at={[-26, -20, 20]} size={[56, 20, 20]} tone="coral" left={<Ribs />} />
      <Box at={[12, -14, 48]} size={[32, 14, 14]} tone="sun" />
      <Box at={[-20, 28]} size={[34, 14, 14]} tone="pink" />
    </g>
  ),
  arcade: (
    <g>
      <Tree at={[-42, -10]} s={0.9} />
      <Box
        at={[-20, -22]}
        size={[42, 30, 92]}
        tone="coral"
        left={
          <>
            <rect x={3} y={4} width={36} height={13} rx={2} fill="#ffd04d" />
            <Sign x={21} y={14} size={10} fill="#7a2c14">PLAY</Sign>
            <rect x={4} y={22} width={34} height={28} rx={2} fill="#0b2935" />
            <path d="M12 30H18V26H24V30H30V40H26V36H16V40H12Z" fill="#4cd9c5" />
            <circle cx={33} cy={44} r={2} fill="#ffd04d" />
            <rect x={10} y={70} width={22} height={14} rx={2} fill="#a53a1c" />
          </>
        }
      />
      <Box at={[-20, 8]} size={[42, 13, 36]} tone="slate" top={<><circle cx={27} cy={6} r={3} fill="#ff8fb8" /><circle cx={35} cy={6} r={3} fill="#ffd04d" /></>} />
      <path d="M-20-27V-39" stroke="#e6f1f2" strokeWidth={3} />
      <circle cx={-20} cy={-41} r={5} fill="#ff8fb8" />
      <Box at={[32, 12]} size={[9, 9, 9]} tone="sun" />
    </g>
  ),
  chip: (
    <g>
      {[-26, -13, 0, 13, 26].map((n) => (
        <g key={n}>
          <Box at={[n - 3, -44]} size={[6, 88, 5]} tone="sun" />
          <Box at={[-44, n - 3]} size={[88, 6, 5]} tone="sun" />
        </g>
      ))}
      <Box at={[-34, -34, 3]} size={[68, 68, 14]} tone="slate" />
      <Box
        at={[-20, -20, 17]}
        size={[40, 40, 12]}
        tone="aqua"
        top={
          <g fill="none" stroke="#0b5f56" strokeWidth={2.4}>
            <rect x={12} y={12} width={16} height={16} rx={2} fill="#ffd04d" stroke="none" />
            <path d="M4 8H20V12M36 16H28M8 36V24H12M24 36V28" />
          </g>
        }
      />
    </g>
  ),
} satisfies Record<string, ReactNode>;

function Ribs() {
  return <path d="M7 3V17M14 3V17M21 3V17M28 3V17M35 3V17M42 3V17M49 3V17" stroke="#0b2935" strokeOpacity={0.25} strokeWidth={2} />;
}

export type LandmarkName = keyof typeof landmarks;

export const Landmark = ({ name }: { name: LandmarkName }) => landmarks[name];
