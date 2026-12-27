import type { Localized } from '../../src/i18n';
import { Cards, Program } from '../program';
import { ease, Show, pops, type Moment, type SceneList, type Sound, type Version } from '../kit';
import { summaryScene, titleScene } from '../parts';

const points: Localized[] = [
  { en: 'Make the bug happen again', ar: 'اجعل الخطأ يحدث من جديد' },
  { en: 'Say what you expected, look inside', ar: 'قل ما توقعته، وانظر إلى الداخل' },
  { en: 'Change one thing at a time', ar: 'غيّر شيئًا واحدًا كل مرة' },
];

export const scenes: SceneList = [
  { Scene: Quiet },
  { from: 'title', Scene: titleScene({ en: 'Finding and fixing bugs', ar: 'اكتشاف الأخطاء وإصلاحها' }, 'observatory', 3) },
  { from: 'method', Scene: Method },
  { from: 'case', Scene: Case },
  { from: 'friends', Scene: Friends },
  { from: 'sum', Scene: summaryScene(points, 'observatory', 3) },
];

export const sounds = (m: Version): Sound[] => [
  { t: m.end('runs') - 0.9, kind: 'bad' },
  ...pops(m, 'again', 'expect', 'look', 'one', 'two', 'off', 'spell', 'text', 'return'),
  { t: m.end('got') - 0.4, kind: 'bad' },
  { t: m.start('cause') + 1.4, kind: 'bad' },
  { t: m.end('fix') - 0.7, kind: 'good' },
  ...pops(m, 'sum1', 'sum2', 'sum3'),
];

// ---------- No error, and still wrong ----------

function Quiet({ t, end, start }: Moment) {
  const wrong = t > end('runs') - 0.9;
  return (
    <div className="game-hud" dir="ltr" style={{ gap: 40 }}>
      <p className="hello" style={{ opacity: ease(t, 0.4), fontSize: 76 }}>The largest of <span style={{ color: '#ffd873' }}>-5</span> and <span style={{ color: '#ffd873' }}>-2</span> is</p>
      <p className="bignum" style={{ opacity: ease(t, start('runs') + 0.8), color: wrong ? 'var(--bad)' : 'var(--good)' }}>0{wrong && '?'}</p>
      <Show t={t} at={start('quiet')}><p className="chip coral">A quiet bug</p></Show>
    </div>
  );
}

function Method(m: Moment) {
  return (
    <Cards
      m={m}
      heading="The method"
      cards={[
        { at: 'again', tone: 'coral', title: '1. Repeat it', text: 'Find the smallest example that goes wrong' },
        { at: 'expect', tone: 'sun', title: '2. Expect', text: 'Work out the right answer by hand' },
        { at: 'look', tone: 'aqua', title: '3. Look inside', text: 'Print the values on the way' },
      ]}
    />
  );
}

// ---------- The case ----------

function Case(m: Moment) {
  const { t, start, end } = m;
  const printing = t > start('print') + 0.6;
  const fixed = t > start('fix') + 0.9;
  const lines = ['const numbers = [-5, -2];', `let largest = ${fixed ? 'numbers[0]' : '0'};`, 'for (const number of numbers) {', printing ? '  console.log(number, largest);' : '', '  if (number > largest) {', '    largest = number;', '  }', '}', 'console.log(largest);'];
  return (
    <Program
      m={m}
      lines={lines}
      at={[['case', 1], ['got', 9, 'bad'], ['print', 4], ['one', 5], ['two', 5], ['cause', 2, 'bad'], ['fix', 2, 'good']]}
      holders={[
        { name: 'number', tone: 'coral', values: [['', 'print'], ['-5', start('one') + 0.2], ['-2', start('two') + 0.2]] },
        { name: 'largest', tone: 'sun', values: [['0', end('got') - 0.4], ['-2', end('fix') - 0.7]] },
      ]}
      prints={
        t < start('print') ? [['0', end('got') - 0.4, true]]
        : fixed ? [['-5 -5', end('fix') - 1.5], ['-2 -5', end('fix') - 1.1], ['-2', end('fix') - 0.7]]
        : [['-5 0', start('one') + 0.2], ['-2 0', start('two') + 0.2]]
      }
      rows={2}
    />
  );
}

function Friends(m: Moment) {
  return (
    <Cards
      m={m}
      heading="The usual suspects"
      cards={[
        { at: 'off', tone: 'coral', title: 'Off by one', code: 'i < 3\ni <= 3' },
        { at: 'spell', tone: 'sun', title: 'Spelling', code: 'list.lenght' },
        { at: 'text', tone: 'pink', title: 'Text', code: '"5" + 5' },
        { at: 'return', tone: 'aqua', title: 'No return', code: 'undefined' },
      ]}
    />
  );
}
