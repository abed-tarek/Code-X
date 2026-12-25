import type { ReactNode } from 'react';
import { Boat, Island } from '../../src/art/Island';
import type { ToneName } from '../../src/art/iso';
import type { LandmarkName } from '../../src/art/landmarks';
import { Icon } from '../../src/components/Icon';
import type { Localized } from '../../src/i18n';
import { ease, glide, mix, pops, Show, type Moment, type SceneList, type Sound, type Version } from '../kit';
import { Person, Pointer, summaryScene, titleScene } from '../parts';

const points: Localized[] = [
  { en: 'Software is made by a team', ar: 'البرامج يصنعها فريق' },
  { en: 'Every role asks a different question', ar: 'كل دور يطرح سؤالًا مختلفًا' },
  { en: 'You have time to find yours', ar: 'لديك وقت لتجد دورك' },
];

export const scenes: SceneList = [
  { Scene: Save },
  { from: 'title', Scene: titleScene({ en: 'Who does what?', ar: 'من يفعل ماذا؟' }, 'lighthouse', 9) },
  { from: 'follow', Scene: Team },
  { from: 'small', Scene: Company },
  { from: 'day', Scene: Day },
  { from: 'review', Scene: Review },
  { from: 'you', Scene: Paths },
  { from: 'sum', Scene: summaryScene(points, 'blocks', 5) },
];

export const sounds = (m: Version): Sound[] => [
  { t: pressed(m), kind: 'step' },
  { t: pressed(m) + 0.15, kind: 'good' },
  ...crowd.map((_, i): Sound => ({ t: crowdAt(m, i), kind: 'pop' })),
  ...pops(m, ...roles.map(({ id }) => id), 'sum1', 'sum2', 'sum3'),
  { t: forgotten(m), kind: 'bad' },
  { t: forgotten(m) + 2.2, kind: 'good' },
  ...[0, 1, 2].map((i): Sound => ({ t: jobAt(m, i), kind: 'pop' })),
  { t: joined(m), kind: 'good' },
  ...[0, 1, 2].map((i): Sound => ({ t: realAt(m, i), kind: 'pop' })),
  { t: commented(m), kind: 'pop' },
  { t: approved(m), kind: 'good' },
  ...[0, 1, 2, 3].map((i): Sound => ({ t: m.start('hint') + 0.5 + i * 0.2, kind: 'pop' })),
];

const skins = ['#e8b48a', '#8a5a3c', '#c98f5a', '#f2cba8', '#6b4530', '#d9a06a'];
const hairs = ['#4a2a24', '#14222b', '#14222b', '#b9834f', '#14222b', '#7a2c14'];
const Somebody = ({ i, tone }: { i: number; tone: ToneName }) => <Person tone={tone} skin={skins[i % 6]} hair={hairs[(i * 5 + 1) % 6]} />;
const Bookmark = ({ size, full }: { size: number; full: boolean }) => (
  <svg viewBox="-14 -18 28 36" width={size}><path d="M-10 -15H10V14L0 6 -10 14Z" fill={full ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={4} strokeLinejoin="round" /></svg>
);

// ---------- One small button ----------

const pressed = (m: Version) => mix(m.start('button'), m.end('button'), 0.62);
const crowd: ToneName[] = ['coral', 'pink', 'aqua', 'sky', 'sun', 'white'];
const crowdAt = (m: Version, i: number) => mix(m.start('ten'), m.end('ten'), 0.5) + i * 0.16;

function Save(m: Moment) {
  const { t } = m;
  const words = { dish: { en: 'Lentil soup', ar: 'شوربة عدس' }, save: { en: 'Save', ar: 'احفظ' }, saved: { en: 'Saved', ar: 'حُفظت' } } satisfies Record<string, Localized>;
  const done = t > pressed(m) + 0.12;
  const press = Math.sin(Math.PI * Math.min(1, Math.max(0, (t - pressed(m)) / 0.35)));
  const come = glide(t, 0.9, 1.4);
  const away = glide(t, m.start('ten') + 0.8, 0.9);
  const side = m.lang === 'ar' ? 1 : -1;
  return (
    <>
      <div className="recipe" style={{ opacity: ease(t, 0.3, 0.7), transform: `translateX(${side * 430 * away}px)` }}>
        <svg viewBox="0 0 300 150" preserveAspectRatio="xMidYMid slice">
          <rect width={300} height={150} fill="#73b6f5" />
          <ellipse cx={150} cy={128} rx={120} ry={16} fill="#3c7fc4" />
          <path d="M60 70H240C240 112 200 130 150 130S60 112 60 70Z" fill="#fff" />
          <ellipse cx={150} cy={70} rx={90} ry={20} fill="#e6f1f2" /><ellipse cx={150} cy={71} rx={78} ry={15} fill="#e08a2c" />
          <path d="M120 68q10 -6 20 0M165 74q12 -6 22 0" stroke="#4fb872" strokeWidth={5} strokeLinecap="round" fill="none" />
          {[0, 1, 2].map((i) => <path key={i} d={`M${120 + i * 30} ${44 - ((t * 9 + i * 6) % 14)}q-7 -9 0 -17t0 -15`} stroke="#fff" strokeWidth={4} strokeLinecap="round" fill="none" opacity={0.7 * Math.sin((((t * 9 + i * 6) % 14) / 14) * Math.PI)} />)}
        </svg>
        <div>
          <h3>{words.dish[m.lang]}</h3>
          <span className={`save${done ? ' done' : ''}`} style={{ transform: `scale(${1 - press * 0.1})` }}><Bookmark size={38} full={done} /> {words[done ? 'saved' : 'save'][m.lang]}</span>
        </div>
      </div>
      {away < 1 && <div style={{ opacity: ease(come, 0, 0.3) * (1 - away) }}><Pointer x={mix(1500, m.lang === 'ar' ? 690 : 1230, come)} y={mix(960, 795, come)} press={press} /></div>}
      <svg className="whole" viewBox="0 0 960 540">
        {crowd.map((tone, i) => {
          const pop = ease(t, crowdAt(m, i), 0.45);
          const x = 480 - side * (90 + (i % 3) * 120);
          return <g key={tone} transform={`translate(${x} ${(i < 3 ? 235 : 385) + (1 - pop) * 40}) scale(1.45)`} opacity={pop}><Somebody i={i} tone={tone} /></g>;
        })}
      </svg>
    </>
  );
}

// ---------- The team, one island each ----------

const roles: { id: string; landmark: LandmarkName; name: Localized }[] = [
  { id: 'product', landmark: 'lighthouse', name: { en: 'Product manager', ar: 'مدير المنتج' } },
  { id: 'design', landmark: 'workshop', name: { en: 'Designer', ar: 'المصمّم' } },
  { id: 'frontend', landmark: 'houses', name: { en: 'Frontend developer', ar: 'مطوّر الواجهات الأمامية' } },
  { id: 'backend', landmark: 'servers', name: { en: 'Backend developer', ar: 'مطوّر الخلفية' } },
  { id: 'tester', landmark: 'beacon', name: { en: 'Tester', ar: 'مختبر البرمجيات' } },
  { id: 'devops', landmark: 'containers', name: { en: 'DevOps engineer', ar: 'مهندس DevOps' } },
];
const forgotten = (m: Version) => mix(m.start('equal'), m.end('equal'), 0.55);

function Team(m: Moment) {
  const { t } = m;
  // The trip starts where reading starts, and comes back along the second row.
  const spot = (i: number): [number, number] => {
    const column = i < 3 ? i : 5 - i;
    const x = 170 + column * 310;
    return [m.lang === 'ar' ? 960 - x : x, i < 3 ? 150 : 340];
  };
  const sail = roles.reduce((sum, { id }, i) => (i ? sum + glide(t, m.start(id) - 0.85, 0.9) : sum), 0);
  const [from, to] = [spot(Math.floor(sail)), spot(Math.min(5, Math.floor(sail) + 1))];
  const part = sail - Math.floor(sail);
  const [x, y] = [mix(from[0], to[0], part), mix(from[1], to[1], part)];
  const all = ease(t, m.start('equal') - 0.2);
  const missing = ease(t, forgotten(m), 0.4) - ease(t, forgotten(m) + 2.2, 0.4);
  const active = roles.findLastIndex(({ id }) => t > m.start(id) - 0.2);
  return (
    <svg className="whole tags" viewBox="0 0 960 540">
      <path d={`M${spot(0).join(' ')}L${spot(2).join(' ')}V${spot(3)[1]}L${spot(5).join(' ')}`} fill="none" stroke="var(--route)" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 14" />
      {roles.map(({ id, landmark, name }, i) => {
        const [cx, cy] = spot(i);
        const met = ease(t, m.start(id) - 0.15, 0.5);
        const now = i === active ? 1 - all : 0;
        const lost = i === 4 ? missing : 0;
        return (
          <g key={id} transform={`translate(${cx} ${cy + (1 - ease(t, m.start('follow') - 0.6 + i * 0.1, 0.7)) * 60})`} opacity={ease(t, m.start('follow') - 0.6 + i * 0.1, 0.7)}>
            <g transform={`scale(${0.68 + 0.1 * met * now})`} style={{ filter: `grayscale(${1 - met * (1 - lost)}) brightness(${mix(0.55, 1, met * (1 - lost))})` }}>
              <Island landmark={landmark} seed={i + 2} />
            </g>
            <g opacity={met * (1 - lost)}>
              <rect x={-name[m.lang].length * 5.6 - 18} y={56} width={name[m.lang].length * 11.2 + 36} height={36} rx={18} fill={now > 0.5 ? '#ffd04d' : 'var(--surface)'} />
              <text y={81} fontSize={19} textAnchor="middle" fill={now > 0.5 ? '#2b1c00' : 'var(--ink)'}>{name[m.lang]}</text>
            </g>
            {lost > 0 && <text y={-8} fontSize={90} textAnchor="middle" fill="#ff7d5c" opacity={lost}>{m.lang === 'ar' ? '؟' : '?'}</text>}
          </g>
        );
      })}
      <g transform={`translate(${x + (m.lang === 'ar' ? -1 : 1) * 84} ${y + 28 + Math.sin(t * 2) * 2}) scale(${m.lang === 'ar' ? -0.9 : 0.9} .9)`} opacity={ease(t, m.start('follow') + 0.3) * (1 - all)}>
        <Boat />
        <g transform="translate(-4 -62)" color="#2b0c04"><rect x={-17} y={-17} width={34} height={34} rx={9} fill="#ff7d5c" /><path d="M-7 -10H7V10L0 4 -7 10Z" fill="currentColor" /></g>
      </g>
    </svg>
  );
}

// ---------- Small and large companies ----------

const jobs: { color: string; tone: ToneName; name: Localized }[] = [
  { color: 'coral', tone: 'coral', name: { en: 'Frontend', ar: 'الواجهة' } },
  { color: 'aqua', tone: 'aqua', name: { en: 'Backend', ar: 'الخلفية' } },
  { color: 'pink', tone: 'pink', name: { en: 'Design', ar: 'التصميم' } },
];
const jobAt = (m: Version, i: number) => mix(m.start('small'), m.end('small'), 0.5) + i * 0.35;
const joined = (m: Version) => mix(m.start('full'), m.end('full'), 0.6);

function Company(m: Moment) {
  const { t } = m;
  const grow = glide(t, m.start('large') - 0.3, 0.9);
  const both = ease(t, joined(m), 0.5);
  const near = ease(t, m.start('full'), 0.5);
  const titles = { small: { en: 'Small company', ar: 'شركة صغيرة' }, large: { en: 'Large company', ar: 'شركة كبيرة' } } satisfies Record<string, Localized>;
  const more: { tone: ToneName; name: Localized }[] = [
    { tone: 'coral', name: { en: 'Frontend', ar: 'الواجهة' } },
    { tone: 'aqua', name: { en: 'Backend', ar: 'الخلفية' } },
    { tone: 'pink', name: { en: 'Design', ar: 'التصميم' } },
    { tone: 'sky', name: { en: 'Mobile', ar: 'الهاتف' } },
    { tone: 'sun', name: { en: 'Data', ar: 'البيانات' } },
    { tone: 'white', name: { en: 'Security', ar: 'الأمن' } },
    { tone: 'leaf', name: { en: 'Testing', ar: 'الاختبار' } },
    { tone: 'wood', name: { en: 'DevOps', ar: 'DevOps' } },
  ];
  return (
    <>
      <h2 className="heading" style={{ opacity: ease(t, m.start('small') - 0.4) }}>{titles[grow > 0.5 ? 'large' : 'small'][m.lang]}</h2>
      {grow < 1 && (
        <div className="split company" style={{ opacity: 1 - glide(grow, 0, 0.5) }}>
          <svg viewBox="-60 -95 120 120" width={620} overflow="visible"><Somebody i={0} tone="sky" /></svg>
          <div className="jobs">
            <div className={both > 0.5 ? 'pair on' : 'pair'}>
              {jobs.slice(0, 2).map(({ color, name }, i) => <p key={color} className={color} style={{ opacity: ease(t, jobAt(m, i)) }}>{name[m.lang]}</p>)}
            </div>
            <p className="pink" style={{ opacity: ease(t, jobAt(m, 2)) * (1 - near * 0.7) }}>{jobs[2].name[m.lang]}</p>
            <div className="full" style={{ opacity: both }} dir="ltr">full-stack developer</div>
          </div>
        </div>
      )}
      {grow > 0 && (
        <svg className="whole tags" viewBox="0 0 960 540">
          {more.map(({ tone, name }, i) => {
            const pop = ease(t, m.start('large') + 0.4 + i * 0.13, 0.45);
            const x = 165 + (i % 4) * 210;
            return (
              <g key={tone} transform={`translate(${m.lang === 'ar' ? 960 - x : x} ${(i < 4 ? 215 : 385) + (1 - pop) * 30})`} opacity={pop}>
                <g transform="scale(1.15)"><Somebody i={i + 1} tone={tone} /></g>
                <text y={42} fontSize={22} textAnchor="middle" fill="var(--ink)">{name[m.lang]}</text>
              </g>
            );
          })}
        </svg>
      )}
    </>
  );
}

// ---------- A real day ----------

const realAt = (m: Version, i: number) => mix(m.start('real'), m.end('real'), [0.45, 0.62, 0.8][i]);

function Day(m: Moment) {
  const { t } = m;
  const real = glide(t, m.start('real') - 0.2, 0.7);
  const cards: { color: string; name: Localized; art: ReactNode }[] = [
    { color: 'coral', name: { en: 'Reading', ar: 'القراءة' }, art: <path d="M0 -34C-20 -50 -52 -48 -64 -42V38C-48 32 -20 32 0 46C20 32 48 32 64 38V-42C52 -48 20 -50 0 -34ZM0 -34V44M-46 -20Q-30 -24 -18 -16M-46 4Q-30 0 -18 8M46 -20Q30 -24 18 -16M46 4Q30 0 18 8" /> },
    { color: 'sun', name: { en: 'Thinking', ar: 'التفكير' }, art: <path d="M-18 34C-18 14 -38 8 -38 -18A38 38 0 0 1 38 -18C38 8 18 14 18 34ZM-16 50H16M-8 64H8M-12 -12L0 0 12 -12M0 0V30" /> },
    { color: 'aqua', name: { en: 'Talking', ar: 'الحديث' }, art: <path d="M-66 -44H26V14H-20L-42 34V14H-66ZM40 -18H66V38H48V56L28 38H-2M-46 -24H6M-46 -6H-10" /> },
  ];
  // The film version: code pours down the screen.
  const rows = Math.min(400, Math.floor(Math.max(0, t - m.start('day') - 1) * 9));
  return (
    <>
      {real < 1 && (
        <div className="movie" dir="ltr" style={{ opacity: 1 - real, transform: `scale(${1 - real * 0.1})` }}>
          <div style={{ transform: `translateY(${-Math.max(0, rows - 11) * 52}px)` }}>
            {Array.from({ length: rows }, (_, i) => (
              <p key={i} style={{ paddingInlineStart: ((i * 7) % 4) * 60 }}>
                {[0, 1, 2].map((n) => <i key={n} style={{ width: 60 + ((i * 53 + n * 97) % 210), background: ['#ff9a7f', '#ffd873', '#6fe3d2', '#ffabc9'][(i + n * 2) % 4] }} />)}
              </p>
            ))}
          </div>
        </div>
      )}
      {real > 0 && (
        <div className="codes" style={{ opacity: real }}>
          {cards.map(({ color, name, art }, i) => {
            const pop = ease(t, realAt(m, i) - 0.1, 0.45);
            return (
              <div key={color} className={`code ${color}`} style={{ opacity: mix(0.25, 1, pop), transform: `translateY(${(1 - pop) * 26}px)` }}>
                <svg viewBox="-80 -80 160 160" width={320} fill="none" stroke="var(--tint)" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" opacity={pop}>{art}</svg>
                <p>{name[m.lang]}</p>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}

// ---------- A teammate reads the change ----------

const commented = (m: Version) => m.end('review') - 0.4;
const approved = (m: Version) => mix(m.start('exam'), m.end('exam'), 0.62);

function Review(m: Moment) {
  const { t } = m;
  const words = { comment: { en: 'Can we give x a clearer name?', ar: 'هل نعطي x اسمًا أوضح؟' }, good: { en: 'Looks good!', ar: 'ممتاز!' } } satisfies Record<string, Localized>;
  const fixed = t > approved(m) - 0.8;
  const reading = Math.floor(Math.max(0, t - m.start('review') - 1) / 0.8) % 4;
  return (
    <div className="split code-scene">
      <div>
        <div className="sheet" dir="ltr" style={{ opacity: ease(t, m.start('review') - 0.5) }}>
          <div className={t < commented(m) && reading === 0 ? 'active' : undefined}><i>1</i><span className="c-coral">function</span> <span className="c-aqua">save</span>(recipe) {'{'}</div>
          <div className={t < commented(m) ? (reading === 1 ? 'active' : undefined) : fixed ? undefined : 'active'}><i>2</i>  <span className="c-coral">let</span> <span className={fixed ? 'renamed' : t > commented(m) ? 'sign bad-sign' : undefined}>{fixed ? 'saved' : 'x'}</span> = <span className="c-aqua">load</span>();</div>
          <div className={t < commented(m) && reading === 2 ? 'active' : undefined}><i>3</i>  <span className={fixed ? 'renamed' : undefined}>{fixed ? 'saved' : 'x'}</span>.<span className="c-aqua">push</span>(recipe);</div>
          <div className={t < commented(m) && reading === 3 ? 'active' : undefined}><i>4</i>{'}'}</div>
        </div>
        <div className="talk">
          <Show t={t} at={commented(m)} until={approved(m) - 0.4}><p><bdi>{words.comment[m.lang]}</bdi></p></Show>
          <div className="over"><Show t={t} at={approved(m)}><p className="yes"><Icon name="check" size={60} /> {words.good[m.lang]}</p></Show></div>
        </div>
      </div>
      <svg viewBox="-60 -95 120 120" width={600} overflow="visible" style={{ opacity: ease(t, m.start('review') - 0.3) }}><Somebody i={1} tone="coral" /></svg>
    </div>
  );
}

// ---------- One start, many ways ----------

function Paths(m: Moment) {
  const { t } = m;
  const side = (x: number) => (m.lang === 'ar' ? 960 - x : x);
  const careers: { landmark: LandmarkName; x: number; y: number }[] = [
    { landmark: 'houses', x: 560, y: 125 },
    { landmark: 'servers', x: 815, y: 155 },
    { landmark: 'fortress', x: 560, y: 350 },
    { landmark: 'phone', x: 815, y: 360 },
  ];
  const label: Localized = { en: 'The first stages', ar: 'المراحل الأولى' };
  const start = [205, 265] as const;
  const boat = glide(t, m.start('shared'), 1.6);
  return (
    <svg className="whole tags" viewBox="0 0 960 540">
      {careers.map(({ x, y }, i) => (
        <path key={i} d={`M${side(start[0] + 60)} ${start[1]}Q${side(410)} ${mix(start[1], y, 0.7)} ${side(x)} ${y}`} fill="none" stroke="var(--route)" strokeWidth={5} strokeLinecap="round" strokeDasharray="1 14" opacity={ease(t, m.start('you') + 0.3 + i * 0.15)} />
      ))}
      <g transform={`translate(${side(start[0])} ${start[1]}) scale(${1 + 0.06 * Math.sin(Math.PI * glide(t, m.start('shared') + 0.3, 0.9))})`} opacity={ease(t, m.start('you') - 0.5)}><Island landmark="workshop" seed={2} /></g>
      {careers.map(({ landmark, x, y }, i) => {
        const pop = ease(t, m.start('you') + 0.2 + i * 0.15, 0.6);
        const ask = ease(t, m.start('hint') + 0.5 + i * 0.2, 0.4);
        return (
          <g key={landmark} transform={`translate(${side(x)} ${y + (1 - pop) * 50})`} opacity={pop}>
            <g transform="scale(.72)"><Island landmark={landmark} seed={i + 4} /></g>
            {ask > 0 && <g transform={`translate(66 ${-52 + Math.sin(t * 3 + i) * 3}) scale(${ask})`}><circle r={24} fill="#ffd04d" /><text y={12} fontSize={34} textAnchor="middle" fill="#2b1c00">{m.lang === 'ar' ? '؟' : '?'}</text></g>}
          </g>
        );
      })}
      <g opacity={ease(t, m.start('shared') + 0.2)}><text x={side(start[0])} y={start[1] + 112} fontSize={27} textAnchor="middle" fill="var(--ink)">{label[m.lang]}</text></g>
      <g transform={`translate(${side(mix(350, 345, boat))} ${mix(450, 285, boat) + Math.sin(t * 2) * 2}) scale(${m.lang === 'ar' ? -1.1 : 1.1} 1.1)`} opacity={ease(t, m.start('you'))}><Boat /></g>
    </svg>
  );
}
