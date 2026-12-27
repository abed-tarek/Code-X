import type { Localized } from '../../src/i18n';
import { Cards, Program } from '../program';
import { ease, glide, pops, type Moment, type SceneList, type Sound, type Version } from '../kit';
import { Person, summaryScene, titleScene } from '../parts';

const points: Localized[] = [
  { en: 'if asks a yes or no question', ar: 'if تسأل سؤال نعم أو لا' },
  { en: 'Only the first true way is taken', ar: 'يُنفذ أول طريق صحيح فقط' },
  { en: 'Think about the order', ar: 'فكر في الترتيب' },
];

export const scenes: SceneList = [
  { Scene: Weather },
  { from: 'title', Scene: titleScene({ en: 'Making decisions', ar: 'اتخاذ القرارات' }, 'branches', 4) },
  { from: 'start', Scene: Trace },
  { from: 'order', Scene: Order },
  { from: 'combine', Scene: Combine },
  { from: 'sum', Scene: summaryScene(points, 'branches', 4) },
];

export const sounds = (m: Version): Sound[] => [
  { t: m.start('rain') + 1.4, kind: 'pop' },
  { t: m.start('sun') + 0.4, kind: 'step' },
  { t: m.start('hot') + 1.6, kind: 'bad' },
  { t: m.start('nice') + 1.4, kind: 'good' },
  { t: m.end('print') - 0.4, kind: 'pop' },
  { t: m.end('both') - 2.6, kind: 'pop' },
  { t: m.end('both') - 0.4, kind: 'bad' },
  ...pops(m, 'and', 'or', 'not'),
  ...pops(m, 'sum1', 'sum2', 'sum3'),
];

// ---------- Rain or sun ----------

function Weather({ t, start }: Moment) {
  const dry = glide(t, start('sun') - 0.2, 0.8);
  const open = ease(t, start('rain') + 1.4, 0.6) * (1 - dry);
  return (
    <svg className="whole" viewBox="0 0 960 540">
      <g opacity={dry} transform={`translate(700 ${mixUp(dry)})`}>
        <circle r={46} fill="#ffd04d" />
        {Array.from({ length: 8 }, (_, i) => <path key={i} d="M0 -62V-80" stroke="#ffd04d" strokeWidth={9} strokeLinecap="round" transform={`rotate(${i * 45 + t * 14})`} />)}
      </g>
      <g opacity={1 - dry}>
        {Array.from({ length: 26 }, (_, i) => {
          const y = ((t * 330 + i * 67) % 300) + 130;
          return <path key={i} d={`M${290 + ((i * 53) % 390)} ${y}l-5 22`} stroke="#73b6f5" strokeWidth={5} strokeLinecap="round" opacity={0.8} />;
        })}
        <path d="M290 150a44 44 0 0 1 20 -84a70 70 0 0 1 130 -14a62 62 0 0 1 108 12a54 54 0 0 1 100 20a36 36 0 0 1 -4 66Z" fill="#a9c7cb" />
      </g>
      <g transform="translate(480 420) scale(2.1)">
        <Person tone="coral" />
        {open > 0 && (
          <g transform={`translate(24 -34) scale(${open})`}>
            <path d="M0 10V-46" stroke="#5c3519" strokeWidth={4} strokeLinecap="round" />
            <path d="M-56 -44C-50 -84 50 -84 56 -44Q42 -54 28 -44Q14 -54 0 -44Q-14 -54 -28 -44Q-42 -54 -56 -44Z" fill="#ffd04d" />
          </g>
        )}
      </g>
    </svg>
  );
}
const mixUp = (dry: number) => 200 - dry * 70;

// ---------- Only one way ----------

const lines = ['if (degrees > 30) {', '  console.log("Hot");', '} else if (degrees > 20) {', '  console.log("Nice");', '} else {', '  console.log("Cold");', '}', 'console.log("Bye");'];

function Trace(m: Moment) {
  return (
    <Program
      m={m}
      lines={lines}
      at={[['start', 0], ['hot', 1, m.t > m.start('hot') + 1.6 ? 'bad' : 'on'], ['nice', 3, m.t > m.start('nice') + 1.4 ? 'good' : 'on'], ['print', 4], ['skip', 0], ['always', 8]]}
      holders={[{ name: 'degrees', tone: 'coral', values: [['24', 'start']] }]}
      prints={[['Nice', m.end('print') - 0.4], ['Bye', m.end('always') - 0.5]]}
    />
  );
}

function Order(m: Moment) {
  return (
    <Program
      m={m}
      lines={['if (degrees > 20) {', '  console.log("Nice");', '} else if (degrees > 30) {', '  console.log("Hot");', '}']}
      at={[['order', 0], ['both', 1, 'good'], ['first', 3, 'bad']]}
      holders={[{ name: 'degrees', tone: 'coral', values: [['35', m.end('order') - 1.4]] }]}
      prints={[['Nice', m.end('both') - 2.6, true]]}
      rows={1}
    />
  );
}

function Combine(m: Moment) {
  return (
    <Cards
      m={m}
      heading="More than one question"
      cards={[
        { at: 'and', tone: 'coral', title: 'and', code: 'age > 5 && age < 18', text: 'Both must be true' },
        { at: 'or', tone: 'sun', title: 'or', code: 'isSick || isTired', text: 'One is enough' },
        { at: 'not', tone: 'aqua', title: 'not', code: '!isOpen', text: 'Turns it around' },
      ]}
    />
  );
}
