import { useRef, useState } from 'react';
import type { CodeExercise } from '../data/types';
import { useI18n } from '../i18n';
import type { StringKey } from '../i18n/strings';
import { withoutComments, withValue } from '../runner/program';
import { runCode, type CodeRun } from '../runner/run';
import { CodeBlock } from './CodeBlock';
import { CodeEditor } from './CodeEditor';
import { Goals } from './Goals';
import { GuessGame } from './GuessGame';
import { RichText } from './RichText';

const kinds: [RegExp, StringKey][] = [
  [/(provide|resolve).* (export|import)|import.*not found/i, 'errorExport'],
  [/module specifier/i, 'errorPath'],
  [/^SyntaxError.*JSON/, 'errorJson'],
  [/^SyntaxError/, 'errorSyntax'],
  [/^ReferenceError/, 'errorReference'],
  [/^TypeError.*(constant|const|read-?only)/i, 'errorConstant'],
  [/^TypeError.*(failed to fetch|networkerror|load failed)/i, 'errorNetwork'],
  [/^TypeError.*\bnull\b/i, 'errorNull'],
  [/^TypeError/, 'errorType'],
  [/^RangeError/, 'errorRange'],
];

/** The kind of help that fits a message of the browser. */
export const helpFor = (message: string): StringKey => kinds.find(([pattern]) => pattern.test(message))?.[1] ?? 'errorOther';

/** Runs code and remembers what came out. Only the newest run counts. */
export function useRunner() {
  const [result, setResult] = useState<CodeRun | null>(null);
  const [running, setRunning] = useState(false);
  const newest = useRef(0);
  const run = async (code: string, probes?: string[]) => {
    const id = ++newest.current;
    setRunning(true);
    const next = await runCode(code, probes);
    if (id !== newest.current) return null;
    setRunning(false);
    setResult(next);
    return next;
  };
  return { result, running, run, clear: () => setResult(null) };
}

/** What the program printed, and what went wrong in plain words. */
export function Output({ result }: { result: CodeRun | null }) {
  const { t } = useI18n();
  const problem = result?.problem;
  return (
    <div className="output" role="status">
      <strong>{t('codeOutput')}</strong>
      {!result && <p className="small">{t('codeNotRun')}</p>}
      {result && result.lines.length === 0 && !problem && <p className="small">{t('codeNothing')}</p>}
      {result && result.lines.length > 0 && <pre dir="ltr" tabIndex={0}>{result.lines.join('\n')}</pre>}
      {problem?.kind === 'error' && (
        <>
          <p className="output-error" dir="ltr">{problem.message}</p>
          <p>
            {t('codeErrorLine', { n: problem.line })} {t(helpFor(problem.message))}
          </p>
        </>
      )}
      {problem?.kind === 'endless' && <p>{t('codeEndless')}</p>}
      {problem?.kind === 'blocked' && <p>{t('codeBlocked')}</p>}
    </div>
  );
}

export const lineOf = (result: CodeRun | null) => (result?.problem?.kind === 'error' ? result.problem.line : undefined);

/** An example the student can run and change. */
export function Playground({ code: original, caption }: { code: string; caption?: string }) {
  const { t } = useI18n();
  const [code, setCode] = useState(original);
  const { result, running, run, clear } = useRunner();
  return (
    <figure className="play">
      <CodeEditor
        value={code}
        label={t('yourCode')}
        problemLine={lineOf(result)}
        onRun={() => void run(code)}
        onChange={(next) => {
          setCode(next);
          clear();
        }}
      />
      <div className="actions">
        <button type="button" className="button" disabled={running} onClick={() => void run(code)}>{t('codeRun')}</button>
        {code !== original && (
          <button
            type="button"
            className="button quiet"
            onClick={() => {
              setCode(original);
              clear();
            }}
          >
            {t('codeReset')}
          </button>
        )}
      </div>
      <Output result={result} />
      {caption && <figcaption><RichText text={caption} /></figcaption>}
    </figure>
  );
}

/** Tries before the solution is offered. */
const TRIES = 3;

export function CodeTask({ exercise, onDone }: { exercise: CodeExercise; onDone: () => void }) {
  const { t, l } = useI18n();
  const [code, setCode] = useState(exercise.starter);
  const [reached, setReached] = useState<boolean[]>([]);
  const [tries, setTries] = useState(0);
  const [shown, setShown] = useState(false);
  // The last version that did everything, which the game at the end plays with.
  const [working, setWorking] = useState<string | null>(null);
  const { result, running, run, clear } = useRunner();

  const check = async () => {
    const next = await run(code, exercise.checks.map((item) => item.probe ?? 'undefined'));
    if (!next) return;
    const { vary } = exercise;
    const reruns = vary && !next.problem ? await Promise.all(vary.values.map((value) => runCode(withValue(code, vary.name, value)))) : [];
    const others = reruns.map((rerun) => (rerun.problem ? [] : rerun.lines));
    const plain = withoutComments(code);
    const now = exercise.checks.map((item, i) => !next.problem && item.test({ value: next.probes[i]?.value, lines: next.lines, code: plain, others }));
    setReached(now);
    setTries(tries + 1);
    if (now.every(Boolean)) {
      setWorking(code);
      onDone();
    }
  };

  return (
    <>
      {exercise.steps && (
        <ol className="task-steps">
          {l(exercise.steps).map((step) => (
            <li key={step}><RichText text={step} /></li>
          ))}
        </ol>
      )}
      <CodeEditor
        value={code}
        label={t('yourCode')}
        problemLine={lineOf(result)}
        onRun={() => void check()}
        onChange={(next) => {
          setCode(next);
          clear();
        }}
      />
      <div className="actions">
        <button type="button" className="button" disabled={running} onClick={() => void check()}>{t('codeCheck')}</button>
        {code !== exercise.starter && (
          <button
            type="button"
            className="button quiet"
            onClick={() => {
              setCode(exercise.starter);
              setReached([]);
              clear();
            }}
          >
            {t('codeReset')}
          </button>
        )}
      </div>
      <Output result={result} />
      <Goals goals={exercise.checks.map((item, i) => ({ label: l(item.label), done: reached[i] ?? false }))} />
      <p role="status" className="good">{working !== null && t('codeRight')}</p>
      {tries >= TRIES && working === null && !shown && (
        <button type="button" className="button quiet" onClick={() => setShown(true)}>{t('codeShow')}</button>
      )}
      {shown && <CodeBlock code={exercise.solution} language="javascript" caption={t('codeShown')} />}
      {exercise.game && working !== null && <GuessGame code={working} />}
    </>
  );
}
