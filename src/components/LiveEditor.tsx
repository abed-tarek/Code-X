import { useEffect, useMemo, useRef, useState } from 'react';
import type { LiveExercise, LiveSetting } from '../data/types';
import { newNonce } from '../html/page';
import { useI18n } from '../i18n';
import { missingFile, type SourceFile } from '../live/files';
import { buildLive, buildSaved, checkLive, isTest, runTests, type LiveMessage, type LiveProblem, type LiveSource, type Reply, type Tested, type Trouble } from '../live/page';
import { ask } from '../typed/client';
import { isSilenced } from '../typed/tests';
import { helpFor } from './Code';
import { CodeBlock } from './CodeBlock';
import { CodeEditor } from './CodeEditor';
import { Goals } from './Goals';
import { savePage } from './PageEditor';
import { RichText } from './RichText';
import { AuditReport, TestReport } from './Reports';
import { checkTypes, Complaints, TypedEditor, useTypes } from './Typed';

const troubles: Trouble[] = ['none', 'slow', 'error', 'offline'];

interface Told {
  lines: string[];
  problem?: LiveProblem;
}

const silent: Told = { lines: [] };

function missingProblem(files: SourceFile[]): LiveProblem | undefined {
  const missing = missingFile(files);
  return missing && { kind: 'error', message: `Failed to resolve module specifier "${missing.path}"`, file: missing.file, line: missing.line };
}

/** The page with the files as they were when it was last started. */
function LivePageView({ html, css, react, server, storage, files, round, stale, onTold }: Omit<LiveSetting, 'html' | 'react'> & {
  html: string;
  react?: string;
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
    () => (missingFile(files) ? '' : buildLive({ html, css, files, lang, react }, { run, server, trouble, stored: memory.current })),
    // A new run stands for every change that matters.
    [run],
  );

  useEffect(() => setReloaded(false), [round, trouble]);

  useEffect(() => {
    const missing = missingFile(files);
    let told: Told = missing ? { lines: [], problem: missingProblem(files) } : silent;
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
  const { t, l, lang } = useI18n();
  const [files, setFiles] = useState(original);
  // Files in TypeScript lose their types before the page can use them.
  const typed = original[0].name.match(/\.tsx?$/) !== null;
  const types = useTypes(files, typed);
  const [script, setScript] = useState<string>();
  useEffect(() => {
    // The script for tests has React in it too.
    const load = setting.tests ? import('virtual:tests-bundle') : setting.react && import('virtual:react-bundle');
    if (load) void load.then((loaded) => setScript(loaded.default), () => {});
  }, [setting.react, setting.tests]);
  const [started, setStarted] = useState<{ from: SourceFile[]; files: SourceFile[] } | null>(typed ? null : { from: original, files: original });
  const [round, setRound] = useState(0);
  // With tests, those are what the student writes.
  const [open, setOpen] = useState(() => Math.max(0, original.findIndex(({ name }) => isTest(name))));
  const [told, setTold] = useState(silent);
  const html = l(setting.html);
  const stale = started !== null && files !== started.from;
  const file = files[open];
  const hasPage = !setting.tests || setting.react;
  const [tested, setTested] = useState<Tested | null>(null);
  const said = hasPage ? told : tested ? { lines: tested.lines, problem: tested.problem } : silent;
  const { problem } = said;

  useEffect(() => {
    if (!setting.tests || !started || !script) return;
    let current = true;
    setTested(null);
    if (missingFile(started.files)) setTested({ results: [], lines: [], problem: missingProblem(started.files) });
    else void runTests({ html, css: setting.css, files: started.files, lang, react: script }, setting.server).then((next) => current && setTested(next));
    return () => {
      current = false;
    };
  }, [setting.tests, started, script, html, lang]);

  // The page starts by itself as soon as the compiler is ready.
  useEffect(() => {
    if (!started && types.checked) setStarted({ from: types.checked.files, files: types.checked.js });
  }, [started, types.checked]);

  /** Starts the page, and gives back what it runs. */
  const start = async (next = files) => {
    setFiles(next);
    const { js, complaints } = typed ? await ask('check', next) : { js: next, complaints: [] };
    setStarted({ from: next, files: js });
    setRound((count) => count + 1);
    return { js, complaints };
  };
  const change = (code: string) => {
    setFiles(files.map((item, i) => (i === open ? { ...item, code } : item)));
    onChange?.();
  };

  const view = (onRun: () => void) => {
    const editor = {
      label: files.length > 1 ? `${t('yourCode')}: ${file.name}` : t('yourCode'),
      problemLine: !stale && problem?.kind === 'error' && (problem.file ?? files[0].name) === file.name ? problem.line : undefined,
      onRun,
      onChange: change,
    };
    return (
      <div className={`editor${typed ? ' typed' : ''}${hasPage ? '' : ' alone'}`}>
        <div>
          {!setting.react && hasPage && (
            <details className="page-html">
              <summary>{t('styleHtml')}</summary>
              <CodeBlock code={html} language="markup" />
            </details>
          )}
          {files.length > 1 && (
            <div className="choices files" role="group" aria-label={t('liveFiles')} dir="ltr">
              {files.map(({ name }, i) => (
                <button key={name} type="button" aria-pressed={i === open} onClick={() => setOpen(i)}><code>{name}</code></button>
              ))}
            </div>
          )}
          {typed ? <TypedEditor files={files} open={open} complaints={types.complaints} {...editor} /> : <CodeEditor value={file.code} {...editor} />}
        </div>
        {hasPage && <div>
          {started && (!setting.react || script) ? <LivePageView {...setting} react={script} html={html} files={started.files} round={round} stale={stale} onTold={setTold} /> : <p role="status">{t(types.failed ? 'typedFailed' : 'typedLoading')}</p>}
        </div>}
      </div>
    );
  };
  const output = (
    <>
      {typed && <Complaints checked={types.checked} failed={types.failed} several={files.length > 1} />}
      {setting.tests && <TestReport tested={tested} stale={stale} />}
      {setting.audit && started && script && <AuditReport source={{ html, css: setting.css, files: started.files, lang, react: script }} server={setting.server} stale={stale} />}
      {(!setting.tests || said.lines.length > 0 || said.problem) && <Console told={stale ? silent : said} several={files.length > 1} />}
    </>
  );
  return { files, start, view, html, output, typed, script };
}

/** An example page whose JavaScript can be changed. */
export function LivePlayground({ files: original, caption, ...setting }: LiveSetting & { files: SourceFile[]; caption?: string }) {
  const { t } = useI18n();
  const { files, start, view, output } = useLiveEditor(setting, original);
  return (
    <figure className="play">
      {view(() => void start().catch(() => {}))}
      <div className="actions">
        <button type="button" className="button" onClick={() => void start().catch(() => {})}>{t('codeRun')}</button>
        {files !== original && <button type="button" className="button quiet" onClick={() => void start(original).catch(() => {})}>{t('codeReset')}</button>}
      </div>
      {output}
      {caption && <figcaption><RichText text={caption} /></figcaption>}
    </figure>
  );
}

/**
 * Tests are good if they pass, accept other ways to do it right, and notice
 * mistakes. So they also run with other versions of the files they test.
 */
async function judgeTests(source: LiveSource, files: SourceFile[], versions: NonNullable<LiveExercise['versions']>, least: number, server?: Reply[]): Promise<boolean[]> {
  const good = ({ results, problem }: Tested) => !problem && results.length > 0 && results.every(({ passed }) => passed);
  const now = await runTests(source, server);
  if (!good(now)) return [false, ...versions.map(() => false)];
  return [now.results.length >= least, ...(await Promise.all(versions.map(async (version) => {
    // One test accepts nearly everything, which says nothing yet.
    if (version.passes && now.results.length < least) return false;
    const { js } = await ask('check', files.map((file) => version.files.find(({ name }) => name === file.name) ?? file));
    return good(await runTests({ ...source, files: js }, server)) === version.passes;
  })))];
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
  const { css, server, storage, react, tests, audit, types = [], versions = [], least = 1 } = exercise;
  const { files, start, view, html, output, typed, script } = useLiveEditor({ html: exercise.html, css, server, storage, react, tests, audit }, exercise.files, () => {
    // Answers about older code no longer count.
    newest.current += 1;
    setChecking(false);
  });

  const check = async () => {
    const id = ++newest.current;
    setChecking(true);
    let now: boolean[] = [];
    try {
      const { js, complaints } = await start();
      const axe = audit && (await import('axe-core/axe.min.js?raw')).default;
      const source = { html, css, files: js, lang, react: script, axe };
      const works = missingFile(files) ? [] : await Promise.all(exercise.checks.map((item) => checkLive({ ...source, react: react && script }, item, server)));
      const tested = tests && !missingFile(files) ? await judgeTests(source, files, versions, least, server) : versions.map(() => false).concat(tests ? false : []);
      now = typed ? [complaints.length === 0 && !files.some(({ code }) => isSilenced(code)), ...(await checkTypes(files, types)), ...tested, ...works] : works;
    } catch {
      // The compiler stopped, and the box below the editor says so.
    }
    if (id !== newest.current) return;
    setChecking(false);
    setReached(now);
    setTries(tries + 1);
    if (now.length > 0 && now.every(Boolean)) {
      setSolved(true);
      onDone();
    }
  };

  const goals = [...(typed ? [t('typedGoal')] : []), ...types.map(({ label }) => l(label)), ...(tests ? [t('testsGoal', { n: least }), ...versions.map(({ label }) => l(label))] : []), ...exercise.checks.map(({ label }) => l(label))];

  return (
    <>
      {exercise.steps && (
        <ol className="task-steps">
          {l(exercise.steps).map((step) => <li key={step}><RichText text={step} /></li>)}
        </ol>
      )}
      {view(() => void check())}
      <div className="actions">
        <button type="button" className="button" disabled={checking || ((react || tests) && !script)} onClick={() => void check()}>{t('codeCheck')}</button>
        {files !== exercise.files && (
          <button
            type="button"
            className="button quiet"
            onClick={() => {
              newest.current += 1;
              setChecking(false);
              setReached([]);
              void start(exercise.files).catch(() => {});
            }}
          >
            {t('codeReset')}
          </button>
        )}
      </div>
      {output}
      <Goals goals={goals.map((label, i) => ({ label, done: reached[i] ?? false }))} />
      <p role="status" className="good">{solved && t('liveRight')}</p>
      <div className="actions">
        {exercise.save && solved && <button type="button" className="button" onClick={() => savePage(buildSaved({ html, css, files, lang }))}>{t('pageSave')}</button>}
        {tries >= TRIES && !solved && <button type="button" className="button quiet" aria-expanded={shown} onClick={() => setShown(!shown)}>{t('codeShow')}</button>}
      </div>
      {shown && exercise.solution.map(({ name, code }, i) => (
        <CodeBlock key={name} code={exercise.solution.length > 1 ? `// ${name}\n${code}` : code} language={react ? 'tsx' : typed ? 'typescript' : 'javascript'} caption={i === exercise.solution.length - 1 ? t('codeShown') : undefined} />
      ))}
    </>
  );
}
