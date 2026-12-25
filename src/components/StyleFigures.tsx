import { useState, type CSSProperties } from 'react';
import { contrast } from '../css/color';
import { useI18n } from '../i18n';
import type { StringKey } from '../i18n/strings';

const targets = ['li', '.new', 'nav a', '#offer', 'h1, h2'] as const;

/** The page the selectors look at, line by line, with the selectors that find each line. */
const page: [code: string, found: (typeof targets)[number][]][] = [
  ['<nav>', []],
  ['  <a href="/">Home</a>', ['nav a']],
  ['  <a href="/menu">Menu</a>', ['nav a']],
  ['</nav>', []],
  ['<h1>Nile Bakery</h1>', ['h1, h2']],
  ['<p id="offer">Two for one</p>', ['#offer']],
  ['<h2>Bread</h2>', ['h1, h2']],
  ['<ul>', []],
  ['  <li>Sourdough</li>', ['li']],
  ['  <li class="new">Olive</li>', ['li', '.new']],
  ['</ul>', []],
  ['<a href="/all">All bread</a>', []],
];

const explained: Record<(typeof targets)[number], StringKey> = { li: 'selectTag', '.new': 'selectClass', 'nav a': 'selectInside', '#offer': 'selectId', 'h1, h2': 'selectBoth' };

/** Pick a selector and see what it finds. */
export function SelectorFigure() {
  const { t } = useI18n();
  const [picked, setPicked] = useState<(typeof targets)[number]>('li');
  return (
    <figure className="figure">
      <div className="choices" role="group" aria-label={t('selectPick')} dir="ltr">
        {targets.map((target) => (
          <button key={target} type="button" aria-pressed={target === picked} onClick={() => setPicked(target)}><code>{target}</code></button>
        ))}
      </div>
      <pre className="targets" dir="ltr" tabIndex={0}>
        {page.map(([code, found]) => (
          <div key={code} className={found.includes(picked) ? 'found' : undefined}>{code}</div>
        ))}
      </pre>
      <p role="status">{t(explained[picked])}</p>
    </figure>
  );
}

function Slider({ label, value, max, onChange, min = 0, unit = 'px' }: { label: string; value: number; min?: number; max: number; unit?: string; onChange: (value: number) => void }) {
  return (
    <label className="slider">
      <span><code dir="ltr">{label}</code> <bdi>{value}{unit}</bdi></span>
      <input type="range" dir="ltr" min={min} max={max} value={value} onChange={(event) => onChange(Number(event.target.value))} />
    </label>
  );
}

/** The layers around an element, and how wide they make it. */
export function BoxFigure() {
  const { t } = useI18n();
  const [padding, setPadding] = useState(20);
  const [border, setBorder] = useState(6);
  const [margin, setMargin] = useState(16);
  const [whole, setWhole] = useState(false);
  const width = 140;
  const total = whole ? Math.max(width, 2 * (padding + border)) : width + 2 * (padding + border);
  return (
    <figure className="figure box-figure">
      <div className="box-scene">
        <div className="layer-margin" style={{ padding: margin }}>
          <div className="layer-border" style={{ borderWidth: border, padding, width, boxSizing: whole ? 'border-box' : 'content-box' }}>
            <span>{t('boxContent')}</span>
          </div>
        </div>
      </div>
      <div className="sliders">
        <Slider label="padding" value={padding} max={40} onChange={setPadding} />
        <Slider label="border" value={border} max={20} onChange={setBorder} />
        <Slider label="margin" value={margin} max={40} onChange={setMargin} />
        <label className="tick"><input type="checkbox" checked={whole} onChange={(event) => setWhole(event.target.checked)} /> <code dir="ltr">box-sizing: border-box</code></label>
      </div>
      <p role="status">{t('boxTotal', { width, total })}</p>
    </figure>
  );
}

/** How light may text on a white page be? */
export function ContrastFigure() {
  const { t } = useI18n();
  const [grey, setGrey] = useState(170);
  const ratio = contrast([grey, grey, grey], [255, 255, 255]);
  const enough = ratio >= 4.5;
  return (
    <figure className="figure">
      <p className="contrast-text" style={{ color: `rgb(${grey} ${grey} ${grey})` }}>{t('contrastText')}</p>
      <div className="sliders">
        <label className="slider">
          <span>{t('contrastLight')}</span>
          <input type="range" min={0} max={230} value={grey} onChange={(event) => setGrey(Number(event.target.value))} />
        </label>
      </div>
      <p role="status" className={enough ? 'good' : 'bad'}>{t(enough ? 'contrastGood' : 'contrastBad', { ratio: (Math.floor(ratio * 10) / 10).toFixed(1) })}</p>
    </figure>
  );
}

interface Choice {
  property: string;
  values: string[];
}

const flex: Choice[] = [
  { property: 'justify-content', values: ['flex-start', 'center', 'flex-end', 'space-between', 'space-around'] },
  { property: 'align-items', values: ['stretch', 'flex-start', 'center', 'flex-end'] },
  { property: 'flex-direction', values: ['row', 'column'] },
  { property: 'flex-wrap', values: ['nowrap', 'wrap'] },
  { property: 'gap', values: ['0px', '8px', '24px'] },
];

const grid: Choice[] = [
  { property: 'grid-template-columns', values: ['1fr 1fr 1fr', '1fr 2fr', '80px 1fr', 'repeat(4, 1fr)', 'repeat(auto-fit, minmax(90px, 1fr))'] },
  { property: 'gap', values: ['0px', '8px', '24px'] },
  { property: 'justify-items', values: ['stretch', 'center', 'end'] },
];

const camel = (name: string) => name.replace(/-(\w)/g, (_, letter: string) => letter.toUpperCase());

/** Boxes in a container, with a menu for every property of the container. */
function LayoutFigure({ display, choices, items }: { display: 'flex' | 'grid'; choices: Choice[]; items: number }) {
  const { t } = useI18n();
  const [picked, setPicked] = useState<Record<string, string>>({ gap: '8px' });
  const valueOf = ({ property, values }: Choice) => picked[property] ?? values[0];
  const style = Object.fromEntries(choices.map((choice) => [camel(choice.property), valueOf(choice)])) as CSSProperties;
  return (
    <figure className="figure layout-figure">
      <div className="layout-code" dir="ltr">
        <span><b>.box</b> {'{'}</span>
        <span>display: {display};</span>
        {choices.map((choice) => (
          <label key={choice.property}>
            <span>{choice.property}:</span>
            <select value={valueOf(choice)} onChange={(event) => setPicked({ ...picked, [choice.property]: event.target.value })}>
              {choice.values.map((value) => <option key={value}>{value}</option>)}
            </select>
          </label>
        ))}
        <span>{'}'}</span>
      </div>
      <div className="layout-stage" role="img" aria-label={t('layoutStage', { count: items })} style={{ display, ...style }}>
        {Array.from({ length: items }, (_, i) => <span key={i} style={{ paddingBlock: 10 + (i % 3) * 8 }}>{i + 1}</span>)}
      </div>
    </figure>
  );
}

export const FlexFigure = () => <LayoutFigure display="flex" choices={flex} items={5} />;
export const GridFigure = () => <LayoutFigure display="grid" choices={grid} items={8} />;
