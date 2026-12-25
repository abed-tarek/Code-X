import { useEffect, useMemo, useRef, useState } from 'react';
import type { LiveExercise, LiveSetting } from '../data/types';
import { newNonce } from '../html/page';
import { useI18n } from '../i18n';
import { missingFile, type SourceFile } from '../live/files';
import { buildLive, buildSaved, checkLive, type LiveMessage, type LiveProblem, type Trouble } from '../live/page';
import { helpFor } from './Code';
import { CodeBlock } from './CodeBlock';
import { CodeEditor } from './CodeEditor';
import { Goals } from './Goals';
import { savePage } from './PageEditor';
import { RichText } from './RichText';

const troubles: Trouble[] = ['none', 'slow', 'error', 'offline'];

interface Told {
  lines: string[];
  problem?: LiveProblem;
}

const silent: Told = { lines: [] };

/** The page with the files as they were when it was last started. */
function LivePageView({ html, css, server, storage, files, round, stale, onTold }: Omit<LiveSetting, 'html'> & {
  html: string;
  files: SourceFile[];
  /** Goes up each time the student starts the page. */
  round: number;
  stale: boolean;
  onTold: (told: Told) => void;
}) {
  const { t, lang } = useI18n();
  const frame = useRef<HTMLIFrameElement>(null);
  const [trouble, setTrouble] = useState<Trouble>('none');
  const [reloads, setReloads] = useState(0);
  const [reloaded, setReloaded] = useState(false);
  const [stored, setStored] = useState<Record<string, string>>({});
  // What the page starts with. Changes while it is open must not start it again.
  const memory = useRef(stored);
  const tell = useRef(onTold);
  tell.current = onTold;

  const run = useMemo(newNonce, [html, css, files, round, trouble, reloads, lang]);
  const page = useMemo(
    () => (missingFile(files) ? '' : buildLive({ html, css, files, lang }, { run, server, trouble, stored: memory.current })),
    // A new run stands for every change that matters.
    [run],
  );

  useEffect(() => setReloaded(false), [round, trouble]);

  useEffect(() => {
    const missing = missingFile(files);
    let told: Told = missing ? { lines: [], problem: { kind: 'error', message: `Failed to resolve module specifier "${missing.path}"`, file: missing.file, line: missing.line } } : silent;
    tell.current(told);
    const receive = ({ source, data }: MessageEvent) => {
      if (source !== frame.current?.contentWindow || data?.codexLive !== run) return;
      const message = data as LiveMessage;
      if (message.type === 'line') told = { ...told, lines: [...told.lines, message.text] };
      else if (message.type === 'problem') told = { ...told, problem: message.problem };
      else if (message.type === 'stored') {
        memory.current = message.stored;
        setStored(message.stored);
      } else if (message.type === 'reload') {
        setReloaded(true);
        setReloads((count) => count + 1);
      }
      if (message.type === 'line' || message.type === 'problem') tell.current(told);
    };
    addEventListener('message', receive);
    return () => removeEventListener('message', receive);
  }, [run]);

  const entries = Object.entries(stored);
  return (
    <>
      <span className="editor-title">{t('stylePage')}</span>
      {server && (
        <div className="choices server" role="group" aria-label={t('liveServer')}>
          <span>{t('liveServer')}</span>
          {troubles.map((item) => (
            <button key={item} type="button" aria-pressed={item === trouble} onClick={() => setTrouble(item)}>{t(`trouble_${item}`)}</button>
          ))}
        </div>
      )}
      {/* The student's code runs in here and can't reach the app or the network. */}
      <div className="browser"><iframe key={run} ref={frame} title={t('stylePage')} sandbox="allow-scripts allow-forms" srcDoc={page} /></div>
      <p role="status" className="small live-note">{stale ? t('liveOld') : reloaded && t('liveReloaded')}</p>
      {storage && (
        <div className="output memory">
          <strong>{t('liveMemory')}</strong>
          {entries.length === 0 ? <p className="small">{t('liveMemoryEmpty')}</p> : (
            <dl dir="ltr">
              {entries.map(([key, value]) => <div key={key}><dt>{key}</dt> <dd>{value}</dd></div>)}
            </dl>
          )}
          <div className="actions">
            <button type="button" className="button quiet" onClick={() => setReloads(reloads + 1)}>{t('liveReload')}</button>
            {entries.length > 0 && (
              <button
                type="button"
                className="button quiet"
                onClick={() => {
                  memory.current = {};
                  setStored({});
                  setReloads(reloads + 1);
                }}
              >
                {t('liveForget')}
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
}

function Console({ told, several }: { told: Told; several: boolean }) {
  const { t } = useI18n();
  const { lines, problem } = told;
  return (
    <div className="output" role="status">
      <strong>{t('codeOutput')}</strong>
      {lines.length === 0 && !problem && <p className="small">{t('liveNothing')}</p>}
      {lines.length > 0 && <pre dir="ltr" tabIndex={0}>{lines.join('\n')}</pre>}
      {problem?.kind === 'error' && (
        <>
          <p className="output-error" dir="ltr">{problem.message}</p>
          <p>
            {problem.line !== undefined && (several && problem.file ? t('codeErrorFile', { file: problem.file, n: problem.line }) : t('codeErrorLine', { n: problem.line }))}{' '}
            {t(helpFor(problem.message))}
          </p>
        </>
      )}
      {problem?.kind === 'endless' && <p>{t('codeEndless')}</p>}
    </div>
  );
}

/** Files on one side and the page they move on the other. */
function useLiveEditor(setting: LiveSetting, original: SourceFile[], onChange?: () => void) {
  const { t, l } = useI18n();
  const [files, setFiles] = useState(original);
  const [started, setStarted] = useState(original);
  const [round, setRound] = useState(0);
  const [open, setOpen] = useState(0);
  const [told, setTold] = useState(silent);
  const html = l(setting.html);
  const stale = files !== started;
  const file = files[open];
  const { problem } = told;

  const start = (next = files) => {
    setFiles(next);
    setStarted(next);
    setRound(round + 1);
  };
  const change = (code: string) => {
    setFiles(files.map((item, i) => (i === open ? { ...item, code } : item)));
    onChange?.();
  };

  const view = (onRun: () => void) => (
    <div className="editor">
      <div>
        <details className="page-html">
          <summary>{t('styleHtml')}</summary>
          <CodeBlock code={html} language="markup" />
        </details>
        {files.length > 1 && (
          <div className="choices files" role="group" aria-label={t('liveFiles')} dir="ltr">
            {files.map(({ name }, i) => (
              <button key={name} type="button" aria-pressed={i === open} onClick={() => setOpen(i)}><code>{name}</code></button>
            ))}
          </div>
        )}
        <CodeEditor
          value={file.code}
          label={files.length > 1 ? `${t('yourCode')}: ${file.name}` : t('yourCode')}
          problemLine={!stale && problem?.kind === 'error' && (problem.file ?? files[0].name) === file.name ? problem.line : undefined}
          onRun={onRun}
          onChange={change}
        />
      </div>
      <div>
        <LivePageView {...setting} html={html} files={started} round={round} stale={stale} onTold={setTold} />
      </div>
    </div>
  );
  return { files, start, view, html, output: <Console told={stale ? silent : told} several={files.length > 1} /> };
}

/** An example page whose JavaScript can be changed. */
export function LivePlayground({ files: original, caption, ...setting }: LiveSetting & { files: SourceFile[]; caption?: string }) {
  const { t } = useI18n();
  const { files, start, view, output } = useLiveEditor(setting, original);
  return (
    <figure className="play">
      {view(() => start())}
      <div className="actions">
        <button type="button" className="button" onClick={() => start()}>{t('codeRun')}</button>
        {files !== original && <button type="button" className="button quiet" onClick={() => start(original)}>{t('codeReset')}</button>}
      </div>
      {output}
      {caption && <figcaption><RichText text={caption} /></figcaption>}
    </figure>
  );
}

/** Tries before the solution is offered. */
const TRIES = 3;

export function LiveTask({ exercise, onDone }: { exercise: LiveExercise; onDone: () => void }) {
  const { t, l, lang } = useI18n();
  const [reached, setReached] = useState<boolean[]>([]);
  const [checking, setChecking] = useState(false);
  const [tries, setTries] = useState(0);
  const [shown, setShown] = useState(false);
  const [solved, setSolved] = useState(false);
  const newest = useRef(0);
  const { css, server, storage } = exercise;
  const { files, start, view, html, output } = useLiveEditor({ html: exercise.html, css, server, storage }, exercise.files, () => {
    // Answers about older code no longer count.
    newest.current += 1;
    setChecking(false);
  });

  const check = async () => {
    const id = ++newest.current;
    start();
    setChecking(true);
    const source = { html, css, files, lang };
    const now = missingFile(files) ? [] : await Promise.all(exercise.checks.map((item) => checkLive(source, item, server)));
    if (id !== newest.current) return;
    setChecking(false);
    setReached(now);
    setTries(tries + 1);
    if (now.length > 0 && now.every(Boolean)) {
      setSolved(true);
      onDone();
    }
  };

  return (
    <>
      {exercise.steps && (
        <ol className="task-steps">
          {l(exercise.steps).map((step) => <li key={step}><RichText text={step} /></li>)}
        </ol>
      )}
      {view(() => void check())}
      <div className="actions">
        <button type="button" className="button" disabled={checking} onClick={() => void check()}>{t('codeCheck')}</button>
        {files !== exercise.files && (
          <button
            type="button"
            className="button quiet"
            onClick={() => {
              newest.current += 1;
              setChecking(false);
              setReached([]);
              start(exercise.files);
            }}
          >
            {t('codeReset')}
          </button>
        )}
      </div>
      {output}
      <Goals goals={exercise.checks.map((item, i) => ({ label: l(item.label), done: reached[i] ?? false }))} />
      <p role="status" className="good">{solved && t('liveRight')}</p>
      <div className="actions">
        {exercise.save && solved && <button type="button" className="button" onClick={() => savePage(buildSaved({ html, css, files, lang }))}>{t('pageSave')}</button>}
        {tries >= TRIES && !solved && <button type="button" className="button quiet" aria-expanded={shown} onClick={() => setShown(!shown)}>{t('codeShow')}</button>}
      </div>
      {shown && exercise.solution.map(({ name, code }, i) => (
        <CodeBlock key={name} code={exercise.solution.length > 1 ? `// ${name}\n${code}` : code} language="javascript" caption={i === exercise.solution.length - 1 ? t('codeShown') : undefined} />
      ))}
    </>
  );
}
