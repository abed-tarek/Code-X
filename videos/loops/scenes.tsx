import type { Localized } from '../../src/i18n';
import { Program, steps } from '../program';
import { ease, Show, pops, type Moment, type SceneList, type Sound, type Version } from '../kit';
import { summaryScene, titleScene } from '../parts';

const points: Localized[] = [
  { en: 'A loop repeats your lines', ar: 'الحلقة تكرر أسطرك' },
  { en: 'Start, how long, after each round', ar: 'البداية، إلى متى، بعد كل جولة' },
  { en: 'Make sure that it ends', ar: 'تأكد أنها تنتهي' },
];

export const scenes: SceneList = [
  { Scene: Board },
  { from: 'title', Scene: titleScene({ en: 'Loops', ar: 'الحلقات' }, 'windmill', 5) },
  { from: 'parts', Scene: Parts },
  { from: 'zero', Scene: Trace },
  { from: 'endless', Scene: Endless },
  { from: 'sum', Scene: summaryScene(points, 'windmill', 5) },
];

export const sounds = (m: Version): Sound[] => [
  ...pops(m, 'from', 'until', 'step', 'one', 'two', 'third'),
  { t: m.start('three') + 0.4, kind: 'pop' },
  { t: m.start('stop') + 1.4, kind: 'step' },
  { t: m.start('print') + 0.6, kind: 'good' },
  { t: m.start('big') + 2, kind: 'good' },
  { t: m.start('forever'), kind: 'bad' },
  { t: m.start('fix') + 0.8, kind: 'good' },
  ...pops(m, 'sum1', 'sum2', 'sum3'),
];

// ---------- One hundred times ----------

function Board({ t, start }: Moment) {
  const written = steps(t, 0.6, start('three') - 0.3, 26);
  return (
    <>
      <div className="chalk" dir="ltr">
        <div style={{ transform: `translateY(${-Math.max(0, written - 8) * 80}px)` }}>
          {Array.from({ length: written }, (_, i) => <p key={i}>{i + 1}. I will not talk in class.</p>)}
        </div>
      </div>
      <div style={{ position: 'absolute', inset: '330px 330px auto', opacity: ease(t, start('three') + 0.3) }} dir="ltr">
        <div className="panel lines" style={{ boxShadow: '0 20px 80px rgb(0 0 0 / 60%)' }}>
          {['for (let i = 1; i <= 100; i++) {', '  write("I will not talk in class.");', '}'].map((line) => <div key={line} className="line">{line}</div>)}
        </div>
      </div>
    </>
  );
}

// ---------- The three parts ----------

function Parts({ t, start }: Moment) {
  const parts = [['let i = 1', 'from', 'coral', 'Start', 'Runs once'], ['i <= 3', 'until', 'sun', 'How long?', 'Asked before every round'], ['i++', 'step', 'aqua', 'After each round', 'Short for i = i + 1']] as const;
  return (
    <div className="address" dir="ltr">
      <p className="for-parts">
        for ({parts.map(([code, id, color], i) => <span key={id}><span className={t > start(id) - 0.1 ? `lit ${color}` : undefined}>{code}</span>{i < 2 && ';'}</span>)})
      </p>
      <div className="meanings">
        {parts.map(([, id, color, title, text]) => <Show key={id} t={t} at={start(id)}><div className={`meaning ${color}`}><h3>{title}</h3><p>{text}</p></div></Show>)}
      </div>
    </div>
  );
}

// ---------- Round after round ----------

function Trace(m: Moment) {
  const big = m.t > m.start('big') + 0.7;
  const done = m.start('big') + 2;
  return (
    <Program
      m={m}
      lines={['let sum = 0;', `for (let i = 1; i <= ${big ? '1000' : '3'}; i++) {`, '  sum = sum + i;', '}', 'console.log(sum);']}
      at={[['zero', 1], ['one', 3], ['two', 3], ['third', 3], ['stop', 2, 'bad'], ['print', 5], ['big', 2, 'good']]}
      holders={[
        { name: 'i', tone: 'coral', values: [['1', m.start('one') + 0.6], ['2', m.start('two') + 0.7], ['3', m.start('third') + 0.6], ['4', m.start('stop') + 0.5], ['1001', done]] },
        { name: 'sum', tone: 'sun', values: [['0', m.end('zero') - 0.8], ['1', m.end('one') - 0.7], ['3', m.end('two') - 0.7], ['6', m.end('third') - 0.7], ['500500', done]] },
      ]}
      prints={[['6', m.start('print') + 0.6], ['500500', done]]}
    />
  );
}

// ---------- The loop that never ends ----------

function Endless(m: Moment) {
  const { t, start } = m;
  const fixed = t > start('fix') + 0.8;
  const from = start('endless') + 1.2;
  const rounds = Math.max(0, Math.floor((Math.min(t, start('fix') + 0.8) - from) * 5));
  const from2 = start('fix') + 1.6;
  return (
    <Program
      m={m}
      lines={['let coins = 10;', 'while (coins > 0) {', '  console.log(coins);', { code: fixed ? '  coins = coins - 5;' : '', mark: fixed && 'good' }, '}']}
      at={[['endless', 2], ['forever', 2, 'bad'], ['fix', 4, fixed ? 'good' : 'on']]}
      holders={[{ name: 'coins', tone: 'sun', values: [['10', 'endless'], ['5', from2 + 0.5], ['0', from2 + 1]] }]}
      prints={fixed ? [['10', from2], ['5', from2 + 0.5]] : Array.from({ length: rounds }, (_, i): [string, number, boolean] => ['10', from + i * 0.2, t > start('forever')])}
      rows={3}
    />
  );
}
