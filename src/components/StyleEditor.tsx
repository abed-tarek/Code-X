import { useEffect, useMemo, useRef, useState } from 'react';
import { buildStyled, seePage, type Look, type LookMessage } from '../css/styled';
import type { StyleExercise } from '../data/types';
import { newNonce } from '../html/page';
import { useI18n } from '../i18n';
import { CodeBlock } from './CodeBlock';
import { CodeEditor } from './CodeEditor';
import { Goals } from './Goals';
import { savePage } from './PageEditor';
import { RichText } from './RichText';

const SMALLEST = 320;
const WIDEST = 1100;

/** The styles on one side and the page on the other, if wanted as wide as the student likes. */
function StyleEditor({ html, css, onChange, sizes }: { html: string; css: string; onChange: (css: string) => void; sizes?: boolean }) {
  const { t, lang } = useI18n();
  const page = buildStyled(html, css, lang);
  return (
    <div className="editor">
      <div>
        <details className="page-html">
          <summary>{t('styleHtml')}</summary>
          <CodeBlock code={html} language="markup" />
        </details>
        <CodeEditor value={css} label={t('styleCode')} language="css" onChange={onChange} />
      </div>
      <div>
        {sizes ? <SizedPage page={page} /> : (
          <>
            <span className="editor-title">{t('stylePage')}</span>
            <div className="browser"><iframe title={t('stylePage')} sandbox="" srcDoc={page} /></div>
          </>
        )}
      </div>
    </div>
  );
}

/** A page at a chosen width. When there is no room for it, it is drawn smaller. */
function SizedPage({ page }: { page: string }) {
  const { t } = useI18n();
  const [width, setWidth] = useState(1000);
  const [room, setRoom] = useState(700);
  const holder = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const watcher = new ResizeObserver(([entry]) => setRoom(entry.contentRect.width));
    watcher.observe(holder.current!);
    return () => watcher.disconnect();
  }, []);
  const scale = Math.min(1, room / width);
  const height = 380;
  return (
    <>
      <label className="sizer">
        <span className="editor-title">{t('styleWidth', { width })}</span>
        <input type="range" dir="ltr" min={SMALLEST} max={WIDEST} step={20} value={width} onChange={(event) => setWidth(Number(event.target.value))} />
      </label>
      <div className="browser sized" ref={holder} style={{ height }}>
        <iframe title={t('stylePage')} sandbox="" srcDoc={page} style={{ width, height: height / scale, transform: `scale(${scale})` }} />
      </div>
    </>
  );
}

/** An example whose styles can be changed. */
export function StylePlayground({ html, css, caption, sizes }: { html: string; css: string; caption?: string; sizes?: boolean }) {
  const { t } = useI18n();
  const [code, setCode] = useState(css);
  return (
    <figure className="play">
      <StyleEditor html={html} css={code} onChange={setCode} sizes={sizes} />
      {code !== css && (
        <div className="actions">
          <button type="button" className="button quiet" onClick={() => setCode(css)}>{t('codeReset')}</button>
        </div>
      )}
      {caption && <figcaption><RichText text={caption} /></figcaption>}
    </figure>
  );
}

/** Out of sight, shows the page at every width that matters and reports how it looks there. */
function Measure({ html, css, widths, onLooks }: { html: string; css: string; widths: number[]; onLooks: (looks: Look[]) => void }) {
  const { lang } = useI18n();
  const [nonce] = useState(newNonce);
  const [settled, setSettled] = useState(css);
  const holder = useRef<HTMLDivElement>(null);
  const report = useRef(onLooks);
  report.current = onLooks;

  // Not on every key: the pages are only checked once the student pauses.
  useEffect(() => {
    const timer = setTimeout(() => setSettled(css), 200);
    return () => clearTimeout(timer);
  }, [css]);

  const run = useMemo(newNonce, [settled, html, lang]);
  useEffect(() => {
    const looks = new Map<number, Look>();
    const receive = (event: MessageEvent) => {
      const from = [...holder.current!.querySelectorAll('iframe')].findIndex((frame) => frame.contentWindow === event.source);
      const look = (event.data as LookMessage | null)?.codexLook;
      if (from < 0 || look?.run !== run) return;
      looks.set(from, { ...look, width: widths[from] });
      if (looks.size === widths.length) report.current(widths.map((_, i) => looks.get(i)!));
    };
    addEventListener('message', receive);
    return () => removeEventListener('message', receive);
  }, [run, widths]);

  return (
    <div className="measure" ref={holder} aria-hidden="true">
      {widths.map((width) => (
        // Only our own script may run there, and it can't reach the app.
        <iframe key={width} tabIndex={-1} title="" sandbox="allow-scripts" style={{ width }} srcDoc={buildStyled(html, settled, lang, { nonce, run })} />
      ))}
    </div>
  );
}

const oneWidth = [700];

export function StyleTask({ exercise, onDone }: { exercise: StyleExercise; onDone: () => void }) {
  const { t, l, lang } = useI18n();
  const [css, setCss] = useState(exercise.starter);
  const [results, setResults] = useState<boolean[]>([]);
  const [shown, setShown] = useState(false);
  const html = l(exercise.html);
  const solved = exercise.checks.every((_, i) => results[i]);

  return (
    <>
      {exercise.steps && (
        <ol className="task-steps">
          {l(exercise.steps).map((step) => <li key={step}><RichText text={step} /></li>)}
        </ol>
      )}
      <StyleEditor html={html} css={css} onChange={setCss} sizes={Boolean(exercise.widths)} />
      <Measure
        html={html}
        css={css}
        widths={exercise.widths ?? oneWidth}
        onLooks={(looks) => {
          const seen = seePage(html, looks);
          const next = exercise.checks.map((check) => check.test(seen));
          setResults(next);
          if (next.every(Boolean)) onDone();
        }}
      />
      <Goals goals={exercise.checks.map((check, i) => ({ label: l(check.label), done: results[i] ?? false }))} />
      <p role="status" className="good">{solved && t('styleRight')}</p>
      <div className="actions">
        {exercise.save && solved && <button type="button" className="button" onClick={() => savePage(buildStyled(html, css, lang))}>{t('pageSave')}</button>}
        {css !== exercise.starter && (
          <>
            <button type="button" className="button quiet" onClick={() => setCss(exercise.starter)}>{t('codeReset')}</button>
            {!solved && <button type="button" className="button quiet" aria-expanded={shown} onClick={() => setShown(!shown)}>{t('codeShow')}</button>}
          </>
        )}
      </div>
      {shown && <CodeBlock code={exercise.solution} language="css" caption={t('codeShown')} />}
    </>
  );
}
