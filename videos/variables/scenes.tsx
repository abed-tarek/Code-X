import type { Localized } from '../../src/i18n';
import { Cards, Program, steps } from '../program';
import { ease, Show, pops, type Moment, type SceneList, type Sound, type Version } from '../kit';
import { summaryScene, titleScene } from '../parts';

const points: Localized[] = [
  { en: 'A variable is a name for a value', ar: 'المتغير اسم لقيمة' },
  { en: 'One = means: put this into', ar: 'علامة = تعني: ضع في' },
  { en: 'Start with const', ar: 'ابدأ بـ const' },
];

export const scenes: SceneList = [
  { Scene: Game },
  { from: 'title', Scene: titleScene({ en: 'Variables', ar: 'المتغيرات' }, 'blocks', 2) },
  { from: 'box', Scene: Box },
  { from: 'make', Scene: Trace },
  { from: 'words', Scene: Words },
  { from: 'quotes', Scene: Quotes },
  { from: 'sum', Scene: summaryScene(points, 'blocks', 2) },
];

export const sounds = (m: Version): Sound[] => [
  ...[1, 2, 3].map((i): Sound => ({ t: 0.4 + i * 0.8, kind: 'step' })),
  ...pops(m, 'shop', 'make', 'replace', 'let', 'const', 'quotes'),
  { t: m.start('in') + 0.3, kind: 'step' },
  { t: m.end('add') - 1.2, kind: 'pop' },
  { t: m.start('print') + 0.6, kind: 'good' },
  { t: m.start('const') + 3.2, kind: 'bad' },
  { t: m.start('without') + 0.8, kind: 'good' },
  ...pops(m, 'sum1', 'sum2', 'sum3'),
];

// ---------- Things a program remembers ----------

function Game({ t, start }: Moment) {
  return (
    <div className="game-hud" dir="ltr">
      <Show t={t} at={0.3} until={start('shop') - 0.3} style={{ gridArea: '1/1', textAlign: 'center' }}>
        <p className="hello">Score</p>
        <p className="bignum">{steps(t, 0.8, 3, 3) * 50}</p>
      </Show>
      <Show t={t} at={start('shop')} style={{ gridArea: '1/1', textAlign: 'center' }}>
        <p className="hello">The book costs <span style={{ color: '#ffd873' }}>$20</span></p>
        <div style={{ opacity: ease(t, start('shop') + 1.7) }}><p className="hello">Hello, <span style={{ color: '#6fe3d2' }}>Sara</span>!</p></div>
      </Show>
    </div>
  );
}

// ---------- A box with a label ----------

function Box(m: Moment) {
  return (
    <Program m={m} lines={['let score = 0;']} at={[['in', 1]]} holders={[{ name: 'score', tone: 'sun', values: [['', m.start('box') + 2.2], ['0', m.start('in') + 0.3]] }]} />
  );
}

function Trace(m: Moment) {
  return (
    <Program
      m={m}
      lines={['let score = 0;', 'score = 10;', 'score = score + 5;', 'console.log(score);']}
      at={[['make', 1], ['replace', 2], ['add', 3], ['print', 4], ['equals', 0]]}
      holders={[{ name: 'score', tone: 'sun', values: [['0', m.start('make') + 1.6], ['10', m.end('replace') - 1], ['15', m.end('add') - 1.2]] }]}
      prints={[['15', m.start('print') + 0.6]]}
      rows={1}
      aside={<div style={{ opacity: ease(m.t, m.start('equals')), textAlign: 'center' }}><p className="chip coral">= means: put into</p></div>}
    />
  );
}

// ---------- let and const ----------

function Words(m: Moment) {
  return (
    <Cards
      m={m}
      heading="Two ways to make a name"
      cards={[
        { at: 'let', tone: 'sun', title: 'let', code: 'let score = 0;\nscore = 10;', text: 'The value will change' },
        { at: 'const', tone: 'aqua', title: 'const', code: 'const price = 20;\nprice = 30;', text: 'The value stays', result: 'Error!', resultAt: m.start('const') + 3.2 },
      ]}
    />
  );
}

function Quotes(m: Moment) {
  return (
    <Program
      m={m}
      lines={['let score = 15;', 'console.log("score");', 'console.log(score);']}
      at={[['quotes', 2], ['without', 3]]}
      holders={[{ name: 'score', tone: 'sun', values: [['15', 'quotes']] }]}
      prints={[['score', m.start('quotes') + 1.8], ['15', m.start('without') + 0.8]]}
    />
  );
}
