import type { Localized } from '../../src/i18n';
import { Cards, Program } from '../program';
import { Show, pops, type Moment, type SceneList, type Sound, type Version } from '../kit';
import { summaryScene, titleScene } from '../parts';

const points: Localized[] = [
  { en: 'Every value has a type', ar: 'لكل قيمة نوع' },
  { en: '+ adds numbers, but joins text', ar: '+ تجمع الأعداد، وتصل النصوص' },
  { en: 'Number() turns text into a number', ar: 'Number() تحول النص إلى عدد' },
];

export const scenes: SceneList = [
  { Scene: Five },
  { from: 'title', Scene: titleScene({ en: 'Text, numbers, true or false', ar: 'النصوص والأعداد والقيم المنطقية' }, 'phone', 3) },
  { from: 'types', Scene: Kinds },
  { from: 'form', Scene: Trace },
  { from: 'inside', Scene: Inside },
  { from: 'ask', Scene: Ask },
  { from: 'sum', Scene: summaryScene(points, 'phone', 3) },
];

export const sounds = (m: Version): Sound[] => [
  ...pops(m, 'string', 'number', 'bool', 'extra', 'convert', 'dollar'),
  { t: m.start('ten') + 1.6, kind: 'good' },
  { t: m.end('wrong') - 0.6, kind: 'bad' },
  { t: m.end('join') - 0.7, kind: 'bad' },
  { t: m.end('fixed') - 0.4, kind: 'good' },
  { t: m.end('same') - 0.2, kind: 'good' },
  { t: m.end('not') - 0.5, kind: 'bad' },
  ...pops(m, 'sum1', 'sum2', 'sum3'),
];

// ---------- A strange sum ----------

function Five({ t, start, end }: Moment) {
  return (
    <div className="game-hud" dir="ltr">
      <Show t={t} at={0.3} until={start('wrong') - 0.2} style={{ gridArea: '1/1' }}><p className="bignum">5 + 5{t > start('ten') + 1.6 && ' = 10'}</p></Show>
      <Show t={t} at={start('wrong')} style={{ gridArea: '1/1' }}>
        <p className="bignum"><span className={t > end('why') - 1 ? 'lit coral' : undefined}>"5"</span> + 5{t > end('wrong') - 0.6 && ' = "55"'}</p>
      </Show>
    </div>
  );
}

function Kinds(m: Moment) {
  return (
    <Cards
      m={m}
      heading="Three types"
      cards={[
        { at: 'string', tone: 'coral', title: 'String', code: '"Cairo"\n"5"', text: 'Text, in quotes' },
        { at: 'number', tone: 'sun', title: 'Number', code: '42\n3.5', text: 'No quotes' },
        { at: 'bool', tone: 'aqua', title: 'Boolean', code: 'true\nfalse', text: 'Yes or no' },
      ]}
    />
  );
}

// ---------- From text to a number ----------

function Trace(m: Moment) {
  return (
    <Program
      m={m}
      lines={['const typed = "5";', 'const extra = 5;', 'console.log(typed + extra);', '', 'const real = Number(typed);', 'console.log(real + extra);']}
      at={[['form', 1], ['extra', 2], ['join', 3, 'bad'], ['convert', 5], ['fixed', 6, 'good']]}
      holders={[
        { name: 'typed', tone: 'coral', values: [['"5"', m.start('form') + 1.8]] },
        { name: 'extra', tone: 'sun', values: [['5', m.start('extra') + 0.8]] },
        { name: 'real', tone: 'aqua', values: [['5', m.end('convert') - 0.8]] },
      ]}
      prints={[['55', m.end('join') - 0.7, true], ['10', m.end('fixed') - 0.4]]}
    />
  );
}

function Inside(m: Moment) {
  return (
    <Program
      m={m}
      lines={['const name = "Lina";', 'const age = 20;', { code: '`Hello, ${name}!`', at: m.start('inside') + 2 }, { code: '`Next year: ${age + 1}`', at: m.end('dollar') - 0.6 }]}
      at={[['inside', 0], ['dollar', 3]]}
      holders={[{ name: 'name', tone: 'pink', values: [['"Lina"', m.start('inside')]] }, { name: 'age', tone: 'sun', values: [['20', m.start('inside') + 0.3]] }]}
      prints={[['Hello, Lina!', m.end('dollar') - 1.3], ['Next year: 21', m.end('dollar') + 0.2]]}
    />
  );
}

function Ask(m: Moment) {
  return (
    <Cards
      m={m}
      heading="Is it the same?"
      cards={[
        { at: 'same', tone: 'aqua', title: 'Two numbers', code: '5 === 5', result: 'true', resultAt: m.end('same') - 0.2 },
        { at: 'not', tone: 'coral', title: 'Text and a number', code: '"5" === 5', result: 'false', resultAt: m.end('not') - 0.5 },
      ]}
    />
  );
}
