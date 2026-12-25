import { useState } from 'react';
import { useI18n } from '../i18n';
import type { StringKey } from '../i18n/strings';

const lines: { code: string; note: StringKey }[] = [
  { code: 'price.textContent = "90";', note: 'domText' },
  { code: 'price.classList.add("sale");', note: 'domClass' },
  { code: 'list.append(item);', note: 'domAppend' },
  { code: 'title.remove();', note: 'domRemove' },
];

/** The tree of a small page next to the page itself. Every line of code changes both. */
export function DomFigure() {
  const { t } = useI18n();
  const [done, setDone] = useState<number[]>([]);
  const last = done.at(-1);
  const did = (i: number) => done.includes(i);
  const price = did(0) ? '90' : '120';
  const colors = ['blue', 'red', ...(did(2) ? ['green'] : [])];
  const mark = (i: number) => (last === i ? 'changed' : undefined);
  return (
    <figure className="figure dom-figure">
      <div className="choices" role="group" aria-label={t('domPick')} dir="ltr">
        {lines.map(({ code }, i) => (
          <button key={code} type="button" aria-pressed={did(i)} onClick={() => setDone(did(i) ? done.filter((item) => item !== i) : [...done, i])}><code>{code}</code></button>
        ))}
      </div>
      <div className="dom-split">
        <div>
          <strong>{t('domTree')}</strong>
          <div className="dom-tree" dir="ltr">
            body
            <ul>
              {!did(3) && <li>h1 <i>"Bag"</i></li>}
              <li className={mark(0) ?? mark(1)}>p{did(1) && <b>.sale</b>} <i>"{price}"</i></li>
              <li>
                ul
                <ul>
                  {colors.map((color, i) => <li key={color} className={i === 2 ? mark(2) : undefined}>li <i>"{color}"</i></li>)}
                </ul>
              </li>
            </ul>
          </div>
        </div>
        <div>
          <strong>{t('stylePage')}</strong>
          <div className="dom-page" dir="ltr">
            {!did(3) && <b>Bag</b>}
            <span className={did(1) ? 'sale' : undefined}>{price}</span>
            <ul>{colors.map((color) => <li key={color}>{color}</li>)}</ul>
          </div>
        </div>
      </div>
      <p role="status">{t(last === undefined ? 'domStart' : lines[last].note)}</p>
    </figure>
  );
}

const jobs = [
  { name: 'bread', time: 3 },
  { name: 'coffee', time: 2 },
  { name: 'eggs', time: 1 },
];
const longest = jobs.reduce((sum, { time }) => sum + time, 0);

/** Three things that take time: one after another, or all at once. */
export function WaitingFigure() {
  const { t } = useI18n();
  const [together, setTogether] = useState(false);
  let start = 0;
  return (
    <figure className="figure waiting">
      <div className="choices" role="group" aria-label={t('waitingPick')}>
        {[false, true].map((mode) => (
          <button key={String(mode)} type="button" aria-pressed={mode === together} onClick={() => setTogether(mode)}>{t(mode ? 'waitingTogether' : 'waitingOneByOne')}</button>
        ))}
      </div>
      <pre className="targets" dir="ltr" tabIndex={0}>
        {(together ? ['await Promise.all([bread(), coffee(), eggs()]);'] : ['await bread();', 'await coffee();', 'await eggs();']).map((line) => <div key={line}>{line}</div>)}
      </pre>
      <div className="lanes" dir="ltr" aria-hidden="true">
        {jobs.map(({ name, time }) => {
          const from = together ? 0 : start;
          start += time;
          return (
            <div key={name}>
              <span style={{ marginLeft: `${(from / longest) * 100}%`, width: `${(time / longest) * 100}%` }}>{name}</span>
            </div>
          );
        })}
      </div>
      <p role="status">{t(together ? 'waitingFast' : 'waitingSlow')}</p>
    </figure>
  );
}
