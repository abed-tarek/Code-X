import { useEffect, useRef, useState } from 'react';
import type { TypeCheck, TypedExercise } from '../data/types';
import { useI18n } from '../i18n';
import type { StringKey } from '../i18n/strings';
import type { SourceFile } from '../live/files';
import { withoutComments } from '../runner/program';
import type { Checked, Complaint } from '../typed/checker';
import { ask } from '../typed/client';
import { isSilenced, passesTypes } from '../typed/tests';
import { lineOf, Output, useRunner } from './Code';
import { CodeBlock } from './CodeBlock';
import { CodeEditor } from './CodeEditor';
import { Goals } from './Goals';
import { RichText } from './RichText';

const help: [StringKey, number[]][] = [
  ['typeAssign', [2322, 2820]],
  ['typeArgument', [2345, 2769]],
  ['typeCount', [2554, 2555]],
  ['typeProperty', [2339, 2551]],
  ['typeMissing', [2741, 2739, 2740]],
  ['typeExtra', [2353, 2561]],
  ['typeEmpty', [2531, 2532, 2533, 18047, 18048, 18049]],
  ['typeUntyped', [7006, 7005, 7031, 7034]],
  ['typeNever', [2367]],
  ['typeReturn', [2355, 2366, 7030]],
  ['typeUnknown', [2571, 18046]],
  ['typeName', [2304, 2552, 2305, 2724, 2307]],
  ['errorConstant', [2588]],
];
/** Below this, the code can't be read at all. */
const FIRST_MEANING = 2000;
const helpFor = (code: number): StringKey => (code < FIRST_MEANING ? 'errorSyntax' : (help.find(([, codes]) => codes.includes(code))?.[0] ?? 'typeOther'));

/** What the compiler thinks about the files, a moment after the student stops typing. */
export function useTypes(files: SourceFile[], active = true) {
  const [checked, setChecked] = useState<(Checked & { files: SourceFile[] }) | null>(null);
  const [failed, setFailed] = useState(false);
  const known = checked !== null;
  useEffect(() => {
    if (!active) return;
    let current = true;
    const timer = setTimeout(() => {
      ask('check', files).then(
        (answer) => {
          if (!current) return;
          setFailed(false);
          setChecked({ ...answer, files });
        },
        () => current && setFailed(true),
      );
    }, known ? 300 : 0);
    return () => {
      current = false;
      clearTimeout(timer);
    };
  }, [files, active]);
  // While typing, underlines of older code would be in the wrong place.
  const complaints = checked?.files === files ? checked.complaints : [];
  return { checked, complaints, failed };
}

/** A longer list would only scare. */
const SHOWN = 5;

/** The complaints in the compiler's words and in plain ones. */
export function Complaints({ checked, failed, several = false }: { checked: Checked | null; failed: boolean; several?: boolean }) {
  const { t } = useI18n();
  return (
    <div className="output" role="status">
      <strong>{t('typedTitle')}</strong>
      {failed ? <p>{t('typedFailed')}</p> : !checked ? <p className="small">{t('typedLoading')}</p> : checked.complaints.length === 0 ? <p className="good">{t('typedFine')}</p> : (
        <>
          <ul className="complaints">
            {checked.complaints.slice(0, SHOWN).map(({ file, line, column, code, message }) => (
              <li key={`${file}-${line}-${column}-${code}`}>
                <p className="output-error" dir="ltr">{message}</p>
                <p>{several ? t('codeErrorFile', { file, n: line }) : t('codeErrorLine', { n: line })} {t(helpFor(code))}</p>
              </li>
            ))}
          </ul>
          {checked.complaints.length > SHOWN && <p className="small">{t('typedMore', { n: checked.complaints.length - SHOWN })}</p>}
        </>
      )}
    </div>
  );
}

/** An editor that underlines complaints and tells the type of the name at the cursor. */
export function TypedEditor({ files, open, complaints, label, problemLine, onRun, onChange }: {
  files: SourceFile[];
  open: number;
  complaints: Complaint[];
  label: string;
  problemLine?: number;
  onRun: () => void;
  onChange: (code: string) => void;
}) {
  const { t } = useI18n();
  const [type, setType] = useState('');
  const newest = useRef(0);
  const file = files[open];
  const look = (position: number) => {
    const id = ++newest.current;
    ask('typeAt', files, file.name, position).then((found) => id === newest.current && setType(found), () => {});
  };
  return (
    <>
      <CodeEditor
        value={file.code}
        language={file.name.endsWith('x') ? 'tsx' : 'typescript'}
        label={label}
        problemLine={problemLine}
        marks={complaints.filter((item) => item.file === file.name).map((item) => {
          // What goes on in the next line is underlined only up to the end of this one.
          const rest = (file.code.split('\n')[item.line - 1] ?? '').length - item.column;
          return { ...item, length: Math.max(1, Math.min(item.length, rest)) };
        })}
        onRun={onRun}
        onCaret={look}
        onChange={onChange}
      />
      <p className="type-at">
        {type ? <><span>{t('typedAt')}:</span> <code>{type}</code></> : <span className="small">{t('typedAtNothing')}</span>}
      </p>
    </>
  );
}

const asFiles = (code: string): SourceFile[] => [{ name: 'app.ts', code }];

/** An example in TypeScript that the student can run and change. */
export function TypedPlayground({ code: original, caption }: { code: string; caption?: string }) {
  const { t } = useI18n();
  const [files, setFiles] = useState(() => asFiles(original));
  const { checked, complaints, failed } = useTypes(files);
  const { result, running, run, clear } = useRunner();
  const start = async () => {
    const { js } = await ask('check', files);
    await run(js[0].code);
  };
  const change = (code: string) => {
    setFiles(asFiles(code));
    clear();
  };
  return (
    <figure className="play typed">
      <TypedEditor files={files} open={0} complaints={complaints} label={t('yourCode')} problemLine={lineOf(result)} onRun={() => void start().catch(() => {})} onChange={change} />
      <Complaints checked={checked} failed={failed} />
      <div className="actions">
        <button type="button" className="button" disabled={running || !checked} onClick={() => void start().catch(() => {})}>{t('codeRun')}</button>
        {files[0].code !== original && <button type="button" className="button quiet" onClick={() => change(original)}>{t('codeReset')}</button>}
      </div>
      <Output result={result} />
      {checked && (
        <details>
          <summary>{t('typedJs')}</summary>
          <CodeBlock code={checked.js[0].code.replace(/^\n+/, '').replace(/^( {4})+/gm, (space) => space.slice(space.length / 2))} language="javascript" />
        </details>
      )}
      {caption && <figcaption><RichText text={caption} /></figcaption>}
    </figure>
  );
}

/** Which of these the student's types get right. */
export const checkTypes = (files: SourceFile[], checks: Partial<TypeCheck>[]) =>
  Promise.all(checks.map((item) => passesTypes(item, (pieces) => ask('accepts', files, pieces))));

/** Tries before the solution is offered. */
const TRIES = 3;

export function TypedTask({ exercise, onDone }: { exercise: TypedExercise; onDone: () => void }) {
  const { t, l } = useI18n();
  const [files, setFiles] = useState(() => asFiles(exercise.starter));
  const [reached, setReached] = useState<boolean[]>([]);
  const [tries, setTries] = useState(0);
  const [shown, setShown] = useState(false);
  const [solved, setSolved] = useState(false);
  const [checking, setChecking] = useState(false);
  const { checked, complaints, failed } = useTypes(files);
  const { result, running, run, clear } = useRunner();
  const newest = useRef(0);
  const { code } = files[0];

  const check = async () => {
    const id = ++newest.current;
    setChecking(true);
    try {
      const { js, complaints: found } = await ask('check', files);
      const next = await run(js[0].code, exercise.checks.map((item) => item.probe ?? 'undefined'));
      const typed = await checkTypes(files, exercise.checks);
      if (!next || id !== newest.current) return;
      const plain = withoutComments(code);
      const now = [
        found.length === 0 && !isSilenced(code),
        ...exercise.checks.map(({ test }, i) => typed[i] && (!test || (!next.problem && test({ value: next.probes[i]?.value, lines: next.lines, code: plain, others: [] })))),
      ];
      setReached(now);
      setTries((count) => count + 1);
      if (now.every(Boolean)) {
        setSolved(true);
        onDone();
      }
    } catch {
      // The compiler stopped. The box below the editor says so after the next change.
    } finally {
      if (id === newest.current) setChecking(false);
    }
  };
  const change = (next: string) => {
    newest.current += 1;
    setChecking(false);
    setFiles(asFiles(next));
    clear();
  };

  return (
    <div className="typed">
      {exercise.steps && (
        <ol className="task-steps">
          {l(exercise.steps).map((step) => <li key={step}><RichText text={step} /></li>)}
        </ol>
      )}
      <TypedEditor files={files} open={0} complaints={complaints} label={t('yourCode')} problemLine={lineOf(result)} onRun={() => void check()} onChange={change} />
      <Complaints checked={checked} failed={failed} />
      <div className="actions">
        <button type="button" className="button" disabled={running || checking || !checked} onClick={() => void check()}>{t('codeCheck')}</button>
        {code !== exercise.starter && (
          <button
            type="button"
            className="button quiet"
            onClick={() => {
              change(exercise.starter);
              setReached([]);
            }}
          >
            {t('codeReset')}
          </button>
        )}
      </div>
      <Output result={result} />
      <Goals goals={[t('typedGoal'), ...exercise.checks.map(({ label }) => l(label))].map((label, i) => ({ label, done: reached[i] ?? false }))} />
      <p role="status" className="good">{solved && t('codeRight')}</p>
      {tries >= TRIES && !solved && !shown && <button type="button" className="button quiet" onClick={() => setShown(true)}>{t('codeShow')}</button>}
      {shown && <CodeBlock code={exercise.solution} language="typescript" caption={t('codeShown')} />}
    </div>
  );
}
