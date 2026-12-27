import type { ReactNode } from 'react';
import type { Localized } from '../../src/i18n';
import { typed } from '../code';
import { ease, glide, pops, Show, type Moment, type SceneList, type Sound, type Version } from '../kit';
import { Person, summaryScene, titleScene } from '../parts';

const points: Localized[] = [
  { en: 'Search with the words of the answer', ar: 'ابحث بكلمات الإجابة' },
  { en: 'Test what you find', ar: 'جرّب ما تجده' },
  { en: 'Make your question easy to answer', ar: 'اجعل الإجابة عن سؤالك سهلة' },
];

export const scenes: SceneList = [
  { Scene: Stuck },
  { from: 'title', Scene: titleScene({ en: 'Search and ask', ar: 'ابحث واسأل' }, 'observatory', 5) },
  { from: 'page', Scene: Words },
  { from: 'ai', Scene: Assistant },
  { from: 'person', Scene: Ask },
  { from: 'sum', Scene: summaryScene(points, 'observatory', 5) },
];

export const sounds = (m: Version): Sound[] => [
  { t: m.start('nothing'), kind: 'bad' },
  ...pops(m, 'lang', 'want', 'in', 'ai', 'explain', 'goal', 'code', 'error', 'tried', 'sum1', 'sum2', 'sum3'),
  { t: m.start('hit'), kind: 'good' },
  { t: m.start('sure') + 0.4, kind: 'bad' },
  { t: m.start('secret') + 1.8, kind: 'bad' },
  { t: m.start('bad'), kind: 'bad' },
  { t: m.start('answer'), kind: 'good' },
];

const SearchBox = ({ children }: { children: ReactNode }) => (
  <div className="search-box">
    <svg viewBox="0 0 24 24" width={64} fill="none" stroke="#07313d" strokeWidth={2.6} strokeLinecap="round"><circle cx={10} cy={10} r={6.5} /><path d="M15 15l6 6" /></svg>
    {children}
  </div>
);

/** What a search brings back: a title, and gray lines for the text. */
const Result = ({ title, good = false, opacity }: { title: string; good?: boolean; opacity: number }) => (
  <div className={good ? 'result-card good' : 'result-card'} style={{ opacity, transform: `translateY(${(1 - opacity) * 40}px)` }}><h3>{title}</h3><i /><i /></div>
);

// ---------- A search that finds nothing ----------

function Stuck({ t, start }: Moment) {
  const results = ['Buttons and zippers for your coat', 'My cat is weird: 12 signs', 'Help! A song from 1965'];
  return (
    <div className="search" dir="ltr">
      <SearchBox>{typed('my button is weird help', t, start('stuck') + 1.8, 11)}</SearchBox>
      {results.map((title, i) => <Result key={title} title={title} opacity={ease(t, start('nothing') - 0.2 + i * 0.2)} />)}
    </div>
  );
}

// ---------- The words of the answer ----------

function Words({ t, start }: Moment) {
  const words = [['lang', 'css', 'The language', 'coral'], ['want', 'center button', 'Your goal', 'sun'], ['in', 'in div', 'Where it is', 'aqua']] as const;
  return (
    <div className="search" dir="ltr">
      <SearchBox>{words.map(([id, text, , color]) => <span key={id} className={`query-word ${color}`} style={{ opacity: ease(t, start(id) + 0.3) }}>{text}</span>)}</SearchBox>
      {t < start('hit') - 0.3 ? (
        <div className="meanings low">
          {words.map(([id, text, what, color]) => <Show key={id} t={t} at={start(id)} until={start('hit') - 0.5}><div className={`meaning ${color}`}><h3>{what}</h3><p>{text}</p></div></Show>)}
        </div>
      ) : (
        ['How to center a button inside a div with CSS', 'Centering an element: the CSS guide', 'Four ways to center in CSS'].map((title, i) => <Result key={title} title={title} good={i === 0} opacity={ease(t, start('hit') - 0.2 + i * 0.2)} />)
      )}
    </div>
  );
}

// ---------- An assistant ----------

function Assistant({ t, start }: Moment) {
  const second = start('explain') - 0.2;
  const third = start('secret') - 0.2;
  const crossed = glide(t, start('secret') + 1.8, 0.5);
  return (
    <div className="chat" dir="ltr">
      <Show t={t} at={start('ai')} until={second}><p className="mine">What does this error mean?</p></Show>
      <Show t={t} at={start('ai') + 1.2} until={second}>
        <div className="theirs"><b>AI</b><p>The name <code>totl</code> does not exist. Check the spelling.</p></div>
      </Show>
      <Show t={t} at={start('sure')} until={second}><div className="theirs wrong"><b>AI</b><p>JavaScript was made in 1875. I am sure.</p></div></Show>
      {t > second && t < third + 0.4 && (
        <div className="chat-over">
          <Show t={t} at={second + 0.35} until={third}><p className="mine no">Do my exercise for me.</p></Show>
          <Show t={t} at={second + 1} until={third}><p className="mine yes">Explain this line to me. Why is it needed?</p></Show>
          <Show t={t} at={start('explain') + 2.9} until={third}><div className="theirs"><b>You</b><p>Change it, run it, and see if it is true.</p></div></Show>
        </div>
      )}
      {t > third && (
        <div className="chat-over middle">
          <Show t={t} at={third + 0.3}><p className="mine secret">My password is <code>sunshine42</code><i style={{ width: `${crossed * 100}%` }} /></p></Show>
        </div>
      )}
    </div>
  );
}

// ---------- A question people can answer ----------

function Ask({ t, start }: Moment) {
  const rows = [
    ['goal', 'Goal', 'I want to show the total price.', 'coral'],
    ['code', 'Code', 'console.log(totl);', 'sun'],
    ['error', 'Error', 'ReferenceError: totl is not defined', 'pink'],
    ['tried', 'Tried', 'I checked that total has a value.', 'sky'],
  ] as const;
  const better = start('goal') - 0.2;
  const glad = t > start('answer');
  return (
    <div className="split ask" dir="ltr">
      <div className="helper">
        <svg viewBox="-40 -90 80 110" width={420} style={{ transform: `translateY(${glad ? -Math.abs(Math.sin((t - start('answer')) * 5)) * 24 * (1 - ease(t, start('answer') + 0.4, 1.4)) : 0}px)` }}><Person tone="aqua" hair="#1d1a24" skin="#a8693f" /></svg>
        <p style={{ opacity: ease(t, start('bad') + 1.4) }}>{glad ? 'I can help!' : t > better ? '…' : '???'}</p>
      </div>
      <div className="question">
        <Show t={t} at={start('bad') - 0.1} until={better - 0.2}><p className="vague">It doesn’t work!!! Please help!</p></Show>
        {t > better && rows.map(([id, name, text, color]) => (
          <div key={id} className={`ask-row ${color}`} style={{ opacity: ease(t, start(id)), transform: `translateX(${(1 - ease(t, start(id))) * 60}px)` }}><b>{name}</b><span className={id === 'code' || id === 'error' ? 'mono' : undefined}>{text}</span></div>
        ))}
      </div>
    </div>
  );
}
