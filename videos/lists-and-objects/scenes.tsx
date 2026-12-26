import type { Localized } from '../../src/i18n';
import { Program } from '../program';
import { ease, Show, pops, type Moment, type SceneList, type Sound, type Version } from '../kit';
import { summaryScene, titleScene } from '../parts';

const points: Localized[] = [
  { en: 'Lists start at zero', ar: 'القوائم تبدأ من الصفر' },
  { en: 'An object describes one thing', ar: 'الكائن يصف شيئًا واحدًا' },
  { en: 'Together they describe the world', ar: 'معًا يصفان العالم' },
];

export const scenes: SceneList = [
  { Scene: Chat },
  { from: 'title', Scene: titleScene({ en: 'Lists and objects', ar: 'القوائم والكائنات' }, 'containers', 4) },
  { from: 'list', Scene: List },
  { from: 'each', Scene: Trace },
  { from: 'object', Scene: Thing },
  { from: 'both', Scene: Both },
  { from: 'sum', Scene: summaryScene(points, 'containers', 4) },
];

export const sounds = (m: Version): Sound[] => [
  ...pops(m, 'list', 'first', 'second', 'third', 'object', 'dot'),
  { t: m.start('one'), kind: 'good' },
  { t: m.end('zero') - 0.6, kind: 'step' },
  { t: m.start('last') + 1.8, kind: 'step' },
  { t: m.start('none') + 1.6, kind: 'bad' },
  { t: m.start('print') + 1.6, kind: 'good' },
  ...[0, 1, 2].map((i): Sound => ({ t: m.start('both') + 1.2 + i * 0.3, kind: 'pop' })),
  ...pops(m, 'sum1', 'sum2', 'sum3'),
];

// ---------- Thousands of messages ----------

const said = ['Hi!', 'Are you coming?', 'Yes, at 5', 'Great', 'Bring the book', 'Which one?', 'The blue one', 'OK!', 'See you', 'On my way', 'Here', 'Where?'];

function Chat({ t, start }: Moment) {
  const count = Math.floor(ease(t, 0.4, 5) * 12);
  const one = ease(t, start('one') - 0.1, 0.5);
  const first = Math.max(0, count - 7);
  return (
    <div className="stack" dir="ltr">
      <div className="panel lines" style={{ opacity: 1 - one }}>
        {said.slice(first, count).map((text, i) => <div key={text} className="line">const message{first + i + 1} = "{text}";</div>)}
      </div>
      <div style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', opacity: one }}>
        <div className="panel lines"><div className="line good">const messages = ["Hi!", "Yes, at 5", …];</div></div>
      </div>
    </div>
  );
}

// ---------- A list ----------

function List({ t, start, end }: Moment) {
  const fruits = [['"apple"', 'coral'], ['"banana"', 'sun'], ['"cherry"', 'pink']] as const;
  const none = t > start('none') - 0.1;
  const on = none ? 10 : t > start('last') + 1.8 ? 2 : t > end('zero') - 0.6 && t < start('last') - 0.2 ? 0 : -1;
  return (
    <div className="stack" dir="ltr" style={{ gap: 70 }}>
      <div className="panel lines"><div className="line">const fruits = ["apple", "banana", "cherry"];</div></div>
      <div className="crates">
        {fruits.map(([name, color], i) => {
          const come = ease(t, start('list') + 0.5 + i * 0.3);
          return (
            <div key={name} className={`crate ${color} ${on === i ? 'on' : ''}`} style={{ opacity: come, transform: `translateY(${(1 - come) * -60}px)` }}>
              <div>{name}</div><b style={{ opacity: ease(t, start('zero') + 0.6 + i * 0.2) }}>{i}</b>
            </div>
          );
        })}
        <Show t={t} at={start('none')}><div className="crate empty on"><div>undefined</div><b>10</b></div></Show>
      </div>
    </div>
  );
}

function Trace(m: Moment) {
  return (
    <Program
      m={m}
      lines={['const prices = [20, 5, 10];', 'let total = 0;', '', 'for (const price of prices) {', '  total = total + price;', '}', 'console.log(total);']}
      at={[['each', 4], ['first', 5], ['second', 5], ['third', 5], ['print', 7]]}
      holders={[
        { name: 'price', tone: 'coral', values: [['', m.start('each') + 2.4], ['20', 'first'], ['5', 'second'], ['10', 'third']] },
        { name: 'total', tone: 'sun', values: [['0', m.start('each') + 0.8], ['20', m.start('first') + 0.5], ['25', m.end('second') - 0.5], ['35', m.end('third') - 0.5]] },
      ]}
      prints={[['35', m.start('print') + 1.6]]}
      rows={1}
    />
  );
}

// ---------- An object, and a list of them ----------

function Thing({ t, start }: Moment) {
  const facts = [['name', '"Omar"'], ['age', '20'], ['city', '"Cairo"']];
  const dot = start('dot') + 1.8;
  const picked = t > dot + 0.9 ? 'city' : 'name';
  return (
    <div className="split" dir="ltr">
      <div className="facts" style={{ opacity: ease(t, start('object') - 0.4) }}>
        <h3>student</h3>
        {facts.map(([name, value], i) => <p key={name} className={t > dot && picked === name ? 'on' : undefined} style={{ opacity: ease(t, start('object') + 1.6 + i * 0.4) }}><b>{name}</b>{value}</p>)}
      </div>
      <div style={{ width: '100%', display: 'grid', gap: 34, opacity: ease(t, start('dot')) }}>
        <div className="panel lines"><div className="line">student.{t > dot ? picked : ''}</div></div>
        <div className="printed" style={{ height: 160 }}><span>Value</span>{t > dot + 0.2 && <p>{picked === 'city' ? '"Cairo"' : '"Omar"'}</p>}</div>
      </div>
    </div>
  );
}

function Both({ t, start }: Moment) {
  const rows = [['"Notebook"', '12'], ['"Pen"', '3'], ['"Bag"', '40']];
  return (
    <div className="split" dir="ltr">
      <div className="panel lines">
        <div className="line">const cart = [</div>
        {rows.map(([name, price]) => <div key={name} className="line" style={{ fontSize: 36 }}>  {'{'} name: {name}, price: {price} {'}'},</div>)}
        <div className="line">];</div>
      </div>
      <div className="table">
        {rows.map(([name, price], i) => {
          const come = ease(t, start('both') + 1.2 + i * 0.3);
          return <p key={name} style={{ opacity: come, transform: `translateX(${(1 - come) * 60}px)` }}><b>{i}</b><span>{name.slice(1, -1)}</span><span>${price}</span></p>;
        })}
      </div>
    </div>
  );
}
