import type { Localized } from '../../src/i18n';
import { Box, Round } from '../../src/art/iso';
import { Cards, Program } from '../program';
import { ease, glide, mix, pops, type Moment, type SceneList, type Sound, type Version } from '../kit';
import { summaryScene, titleScene } from '../parts';

const points: Localized[] = [
  { en: 'Steps with a name', ar: 'خطوات لها اسم' },
  { en: 'It runs only when you call it', ar: 'تعمل فقط عندما تستدعيها' },
  { en: 'return sends the result out', ar: 'return تُخرج النتيجة' },
];

export const scenes: SceneList = [
  { Scene: Juicer },
  { from: 'title', Scene: titleScene({ en: 'Functions', ar: 'الدوال' }, 'workshop', 3) },
  { from: 'write', Scene: Trace },
  { from: 'mix', Scene: Mix },
  { from: 'why', Scene: Why },
  { from: 'sum', Scene: summaryScene(points, 'workshop', 3) },
];

export const sounds = (m: Version): Sound[] => [
  { t: 0.9, kind: 'step' },
  { t: m.end('juice') - 0.6, kind: 'good' },
  ...pops(m, 'machine', 'call', 'into', 'log', 'return', 'once'),
  { t: m.end('work') - 0.7, kind: 'step' },
  { t: m.end('out') - 0.6, kind: 'pop' },
  { t: m.start('print') + 0.5, kind: 'good' },
  { t: m.end('without') - 0.8, kind: 'bad' },
  { t: changed(m), kind: 'good' },
  ...pops(m, 'sum1', 'sum2', 'sum3'),
];

// ---------- A juicer ----------

function Juicer({ t, start, end }: Moment) {
  const pressed = end('juice') - 1;
  const fill = glide(t, pressed, 1.2);
  const named = ease(t, start('machine'), 0.6);
  return (
    <svg className="whole tags" viewBox="0 0 960 540">
      <g transform="translate(480 350)">
        <ellipse cy={26} rx={190} ry={84} fill="var(--shallow)" opacity={0.3} />
        <Box at={[-62, -52]} size={[112, 100, 70]} tone="aqua" />
        <Round at={[-6, -2, 70]} r={[30, 46]} h={44} tone="white" />
        <ellipse cx={-3.5} cy={-118} rx={46} ry={24} fill="#8fb0b8" />
        {[0, 1, 2].map((i) => {
          const drop = glide(t, 0.7 + i * 0.45, 0.7);
          return drop < 1 && t > 0.3 && <circle key={i} cx={mix(-60 + i * 50, -3, drop)} cy={mix(-250, -126, drop)} r={mix(24, 16, drop)} fill="#ff9d2e" stroke="#d2742f" strokeWidth={3} />;
        })}
        {t > pressed && t < pressed + 1.2 && <path d="M96 -26V26" stroke="#ffb13d" strokeWidth={8} strokeLinecap="round" />}
        <path d="M66 -34H96V-26" fill="none" stroke="#219a8c" strokeWidth={12} strokeLinecap="round" />
        <path d={`M78 ${mix(62, 32, fill)}H114L110 66Q96 72 82 66Z`} fill="#ffb13d" opacity={fill > 0 ? 1 : 0} />
        <path d="M74 20H118L112 66Q96 74 80 66Z" fill="#fff" opacity={0.35} />
      </g>
      <g fontSize={34} textAnchor="middle" fill="var(--ink)">
        <g opacity={named}>
          <text x={250} y={210}>What goes in</text><path d="M376 200H416" stroke="#ffd04d" strokeWidth={6} strokeLinecap="round" />
          <text x={786} y={390}>What comes out</text><path d="M612 380H632" stroke="#ffd04d" strokeWidth={6} strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}

// ---------- Calling a function ----------

function Trace(m: Moment) {
  return (
    <Program
      m={m}
      lines={['function add(a, b) {', '  const sum = a + b;', '  return sum;', '}', '', 'const total = add(20, 5);', 'console.log(total);']}
      at={[['write', 1], ['plan', 0], ['call', 6], ['into', 1], ['work', 2], ['out', m.t > m.end('out') - 1 ? 6 : 3], ['print', 7]]}
      holders={[
        { name: 'a, b', tone: 'coral', values: [['20, 5', m.start('into') + 0.3]] },
        { name: 'sum', tone: 'sun', values: [['25', m.end('work') - 0.7]] },
        { name: 'total', tone: 'aqua', values: [['25', m.end('out') - 0.6]] },
      ]}
      prints={[['25', m.start('print') + 0.5]]}
      rows={1}
    />
  );
}

function Mix(m: Moment) {
  return (
    <Cards
      m={m}
      heading="Not the same thing"
      cards={[
        { at: 'log', tone: 'coral', title: 'console.log', text: 'Shows a value to you' },
        { at: 'return', tone: 'aqua', title: 'return', text: 'Gives a value to the program' },
        { at: 'without', tone: 'slate', title: 'No return', text: 'Nothing comes out', result: 'undefined', resultAt: m.end('without') - 0.8 },
      ]}
    />
  );
}

// ---------- One rule, three places ----------

const changed = (m: Version) => m.end('change') - 0.9;

function Why(m: Moment) {
  const { t, start } = m;
  const price = t > changed(m) ? 20 : 15;
  const lit = t > start('change') + 1;
  return (
    <div className="rule-scene" dir="ltr">
      <div className="panel lines" style={{ opacity: ease(t, start('why') - 0.2) }}>
        <div className="line">function delivery() {'{'}</div>
        <div className={lit ? (price === 20 ? 'line good' : 'line on') : 'line'}>  return {price};</div>
        <div className="line">{'}'}</div>
      </div>
      <div className="uses">
        {['Cart', 'Checkout', 'Receipt'].map((name, i) => {
          const come = ease(t, start('once') + 1.6 + i * 0.3);
          return (
            <div key={name} className="paper sun" style={{ height: 340, opacity: come, transform: `translateY(${(1 - come) * 50}px)` }}>
              <p>{name}</p><small>Delivery</small><strong style={{ color: price === 20 ? '#4cd9c5' : undefined }}>${price}</strong>
            </div>
          );
        })}
      </div>
    </div>
  );
}
