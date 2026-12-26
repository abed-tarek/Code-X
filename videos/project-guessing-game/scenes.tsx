import type { Localized } from '../../src/i18n';
import { Cards, Program } from '../program';
import { ease, Show, pops, type Moment, type SceneList, type Sound, type Version } from '../kit';
import { summaryScene, titleScene } from '../parts';

const points: Localized[] = [
  { en: 'Cut the problem into small pieces', ar: 'قسّم المشكلة إلى أجزاء صغيرة' },
  { en: 'Solve and test one at a time', ar: 'حل واختبر جزءًا بعد جزء' },
  { en: 'Guess the middle', ar: 'خمّن الوسط' },
];

export const scenes: SceneList = [
  { Scene: Game },
  { from: 'title', Scene: titleScene({ en: 'A number guessing game', ar: 'لعبة تخمين الرقم' }, 'arcade', 4) },
  { from: 'plan', Scene: Plan },
  { from: 'random', Scene: Random },
  { from: 'answer', Scene: Answer },
  { from: 'tip', Scene: Tip },
  { from: 'sum', Scene: summaryScene(points, 'arcade', 4) },
];

export const sounds = (m: Version): Sound[] => [
  ...['try1', 'try2'].map((id): Sound => ({ t: m.end(id) - 0.6, kind: 'step' })),
  { t: m.end('try3') - 0.5, kind: 'good' },
  ...pops(m, 'p1', 'p2', 'p3', 'random', 'times', 'floor', 'a1', 'a2', 'a3'),
  { t: m.end('plus') - 1, kind: 'good' },
  { t: m.end('a4') - 0.6, kind: 'good' },
  ...halving(m).map(({ at }): Sound => ({ t: at, kind: 'step' })),
  ...pops(m, 'sum1', 'sum2', 'sum3'),
];

// ---------- Playing ----------

function Game({ t, start, end }: Moment) {
  const guesses = [['try1', '50', 'Too low', '#73b6f5'], ['try2', '75', 'Too high', '#ff7d5c'], ['try3', '63', 'That’s it!', '#4cd9c5']] as const;
  return (
    <>
      <div className="game-hud"><Show t={t} at={0.4} until={start('try1') - 0.3}><p className="bignum">1 … ? … 100</p></Show></div>
      <div className="guess-list" dir="ltr">
        {guesses.map(([id, number, answer, color]) => (
          <div key={id} className="guess" style={{ opacity: ease(t, start(id) - 0.1) }}><b>{number}</b><span style={{ color, opacity: ease(t, end(id) - 0.7) }}>{answer}</span></div>
        ))}
      </div>
    </>
  );
}

function Plan(m: Moment) {
  return (
    <Cards
      m={m}
      heading="Three small pieces"
      cards={[
        { at: 'p1', tone: 'coral', title: '1. Choose', text: 'A secret number' },
        { at: 'p2', tone: 'sun', title: '2. Compare', text: 'A guess with the secret' },
        { at: 'p3', tone: 'aqua', title: '3. Repeat', text: 'Until the guess is right' },
      ]}
    />
  );
}

// ---------- A secret number ----------

function Random(m: Moment) {
  return (
    <Program
      m={m}
      lines={['const a = Math.random();', { code: 'const b = a * 100;', at: m.start('times') - 0.1 }, { code: 'const c = Math.floor(b);', at: m.start('floor') - 0.1 }, { code: 'const secret = c + 1;', at: m.start('plus') - 0.1 }]}
      at={[['random', 1], ['times', 2], ['floor', 3], ['plus', 4, 'good']]}
      holders={[{ name: 'the number', tone: 'sun', values: [['0.4271', m.start('random') + 2.6], ['42.71', m.start('times') + 0.8], ['42', m.end('floor') - 0.7], ['43', m.start('plus') + 0.7]] }]}
    />
  );
}

// ---------- Four ways out ----------

function Answer(m: Moment) {
  return (
    <Program
      m={m}
      lines={[
        'function answer(guess, secret) {',
        { code: '  if (guess < 1 || guess > 100) {', at: m.start('a1') - 0.1 }, { code: '    return "Not allowed";', at: m.start('a1') + 0.2 },
        { code: '  } else if (guess < secret) {', at: m.start('a2') - 0.1 }, { code: '    return "Too low";', at: m.start('a2') + 0.2 },
        { code: '  } else if (guess > secret) {', at: m.start('a3') - 0.1 }, { code: '    return "Too high";', at: m.start('a3') + 0.2 },
        { code: '  }', at: m.start('a4') + 0.4 }, { code: '  return "Right!";', at: m.end('a4') - 0.8 },
        '}',
      ]}
      at={[['answer', 1], ['a1', 2], ['a2', 4], ['a3', 6], ['a4', m.t > m.end('a4') - 0.8 ? 9 : 0, 'good']]}
    />
  );
}

// ---------- Always the middle ----------

const ranges: [low: number, high: number][] = [[1, 100], [51, 100], [51, 74], [63, 74], [63, 67], [63, 64]];
/** When each answer throws away half of the numbers. */
const halving = (m: Version) => ranges.slice(1).map((range, i) => ({ range, at: m.start('half') + 0.4 + (i * (m.end('seven') - m.start('half') - 0.6)) / 4 }));

function Tip(m: Moment) {
  const done = halving(m).filter(({ at }) => m.t > at);
  const [low, high] = done.length ? done[done.length - 1].range : ranges[0];
  const middle = Math.floor((low + high) / 2);
  const left = high - low + 1;
  return (
    <div className="guess-list" dir="ltr">
      <div className="numbers" style={{ opacity: ease(m.t, m.start('tip') - 0.4) }}>
        {Array.from({ length: 100 }, (_, i) => i + 1).map((n) => <i key={n} className={n < low || n > high ? 'out' : n === middle && m.t > m.start('tip') + 1.6 ? 'middle' : undefined}>{n}</i>)}
      </div>
      <p className="count">{left} left</p>
    </div>
  );
}
