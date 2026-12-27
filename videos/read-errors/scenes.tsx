import type { Localized } from '../../src/i18n';
import { Code } from '../code';
import { ease, glide, pops, Show, type Moment, type SceneList, type Sound, type Version } from '../kit';
import { Person, summaryScene, titleScene } from '../parts';

const points: Localized[] = [
  { en: 'Read the whole message', ar: 'اقرأ الرسالة كاملة' },
  { en: 'Go to the line, then look above it', ar: 'اذهب إلى السطر، ثم انظر فوقه' },
  { en: 'Change one thing at a time', ar: 'غيّر شيئًا واحدًا كل مرة' },
];

export const scenes: SceneList = [
  { Scene: Red },
  { from: 'title', Scene: titleScene({ en: 'Reading error messages', ar: 'قراءة رسائل الخطأ' }, 'lighthouse', 6) },
  { from: 'apart', Scene: Apart },
  { from: 'go', Scene: Fix },
  { from: 'but', Scene: Above },
  { from: 'many', Scene: Many },
  { from: 'sum', Scene: summaryScene(points, 'lighthouse', 6) },
];

export const sounds = (m: Version): Sound[] => [
  { t: m.start('red') + 1.6, kind: 'bad' },
  ...pops(m, 'fail', 'pro', 'kind', 'what', 'where', 'see', 'above', 'sum1', 'sum2', 'sum3'),
  { t: ran(m), kind: 'good' },
  { t: closed(m), kind: 'good' },
  { t: solved(m), kind: 'step' },
  { t: solved(m) + 0.9, kind: 'good' },
];

const parts = ['Uncaught ', 'ReferenceError', ': ', 'totl', ' is not defined\n    at ', 'cart.js:12', ':13'];
const said = [undefined, 'kind', undefined, 'what', undefined, 'where', undefined] as const;
const colors = { kind: 'coral', what: 'sun', where: 'aqua' };

// ---------- Two ways to feel about it ----------

function Red({ t, start }: Moment) {
  const people = [['fail', 'coral', '#4a2a24', '#e8b48a', 'I failed.'], ['pro', 'aqua', '#1d1a24', '#a8693f', 'Now I know where to look.']] as const;
  return (
    <div className="red-scene" dir="ltr">
      <div className="panel message" style={{ opacity: ease(t, start('red') + 1.6, 0.2) }}>{parts.join('')}</div>
      <div className="two-people">
        {people.map(([id, tone, hair, skin, words]) => (
          <Show key={id} t={t} at={start(id) - 0.1}>
            <div className="person">
              <svg viewBox="-40 -82 80 100" width={250}><Person tone={tone} sad={id === 'fail'} hair={hair} skin={skin} /></svg>
              <p className={tone} style={{ opacity: ease(t, start(id) + 0.9) }}>{words}</p>
            </div>
          </Show>
        ))}
      </div>
    </div>
  );
}

// ---------- The parts of a message ----------

function Apart({ t, start }: Moment) {
  const cards = [['kind', 'What kind?', 'A name that doesn’t exist'], ['what', 'What exactly?', 'The name totl'], ['where', 'Where?', 'File cart.js, line 12']] as const;
  return (
    <div className="address" dir="ltr">
      <p className="panel message big">
        {parts.map((part, i) => {
          const id = said[i];
          const on = id !== undefined && t > start(id) - 0.1;
          return <span key={i} className={on ? `lit ${colors[id]}` : undefined}>{part}</span>;
        })}
      </p>
      <div className="meanings">
        {cards.map(([id, title, text]) => <Show key={id} t={t} at={start(id)}><div className={`meaning ${colors[id]}`}><h3>{title}</h3><p>{text}</p></div></Show>)}
      </div>
    </div>
  );
}

// ---------- One missing letter ----------

const fixed = (m: Version) => m.start('fix') + 0.8;
const ran = (m: Version) => m.end('fix') - 0.9;

function Fix(m: Moment) {
  const { t, start } = m;
  const right = t > fixed(m);
  const works = t > ran(m);
  const lines = ['const price = 20;', 'const total = price * 3;', `console.log(${right ? 'total' : 'totl'});`];
  return (
    <div className="stack" dir="ltr">
      <p className="file-tab">cart.js</p>
      <div className="panel"><Code t={t} language="javascript" first={10} lines={lines.map((code, i) => ({ code, mark: i === 2 && t > start('go') + 1.6 && (right ? 'good' : t > start('see') ? 'bad' : 'on') }))} /></div>
      <div className="output"><span>What the program shows</span><strong className={works ? undefined : 'bad'}>{works ? '60' : 'ReferenceError'}</strong></div>
    </div>
  );
}

// ---------- The cause is earlier ----------

const closed = (m: Version) => m.end('stuck') - 0.6;

function Above(m: Moment) {
  const { t, start } = m;
  const above = t > start('above') + 0.3;
  const good = t > closed(m);
  return (
    <div className="stack" dir="ltr">
      <p className="panel message small">SyntaxError: Unexpected identifier 'console'{'\n'}    at colors.js:<span className={t > start('two') - 0.1 ? 'lit sun' : undefined}>2</span></p>
      <div className="panel">
        <Code
          t={t}
          language="javascript"
          lines={[
            { code: `const colors = ["red", "blue"${good ? '];' : ''}`, mark: good ? 'good' : above && 'bad' },
            { code: 'console.log(colors);', mark: !above && t > start('two') && 'on' },
          ]}
        />
      </div>
      <div className="notes-row">
        <Show t={t} at={start('stuck')}><p className="chip sun">Line 2: got stuck here</p></Show>
        <Show t={t} at={start('stuck') + 1.8}><p className="chip coral">Line 1: the cause</p></Show>
      </div>
    </div>
  );
}

// ---------- Eight at once ----------

const solved = (m: Version) => m.start('fall') + 2.6;
const errors = ['ReferenceError: prices is not defined', "TypeError: can't read 'length' of undefined", 'TypeError: total is not a function', "TypeError: can't read 'map' of undefined", 'ReferenceError: list is not defined', 'TypeError: cart is undefined', 'TypeError: show is not a function', "TypeError: can't read 'name' of undefined"];

function Many(m: Moment) {
  const { t, start } = m;
  const done = t > solved(m);
  return (
    <div className="error-list" dir="ltr">
      {errors.map((text, i) => {
        const come = ease(t, start('many') + 0.2 + i * 0.12, 0.35);
        const gone = i === 0 ? 0 : glide(t, solved(m) + 0.5 + i * 0.09, 0.5);
        const first = i === 0 && t > start('many') + 2.6;
        return (
          <p key={i} className={i === 0 && done ? 'done' : first ? 'first' : undefined} style={{ opacity: come * (1 - gone), transform: `translateX(${(1 - come) * -60 + gone * 200}px)` }}>
            <b>{i === 0 && done ? '✓' : i + 1}</b> {text}
          </p>
        );
      })}
    </div>
  );
}
