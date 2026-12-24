import { useMemo, useState } from 'react';
import type { HtmlExercise, OrderExercise, Question } from '../data/types';
import { useI18n } from '../i18n';
import { Icon } from './Icon';
import { moved, OrderList } from './OrderList';
import { RichText } from './RichText';

interface ExerciseProps<T> {
  exercise: T;
  onDone: () => void;
}

/** The same mixed order for everyone: odd positions first, so it never starts solved. */
export function mixedOrder(length: number): number[] {
  const all = Array.from({ length }, (_, i) => i);
  return [...all.filter((i) => i % 2 === 1), ...all.filter((i) => i % 2 === 0)];
}

export function OrderTask({ exercise, onDone }: ExerciseProps<OrderExercise>) {
  const { t, l } = useI18n();
  const total = exercise.steps.length;
  const [order, setOrder] = useState(() => mixedOrder(total));
  const [checked, setChecked] = useState(false);
  const right = order.filter((step, i) => step === i).length;
  const solved = checked && right === total;

  return (
    <>
      <OrderList
        disabled={solved}
        items={order.map((step, i) => ({
          id: String(step),
          label: l(exercise.steps[step]),
          className: checked ? (step === i ? 'right' : 'wrong') : undefined,
        }))}
        onMove={(from, to) => {
          setOrder(moved(order, from, to));
          setChecked(false);
        }}
      />
      {!solved && (
        <button
          type="button"
          className="button"
          onClick={() => {
            setChecked(true);
            if (right === total) onDone();
          }}
        >
          {t('check')}
        </button>
      )}
      <p role="status" className={solved ? 'good' : 'bad'}>
        {checked && (solved ? t('orderRight') : t('orderWrong', { n: right, total }))}
      </p>
    </>
  );
}

export function HtmlTask({ exercise, onDone }: ExerciseProps<HtmlExercise>) {
  const { t, l, lang } = useI18n();
  // Until the student types, the starter follows the interface language.
  const [typed, setTyped] = useState<string | null>(null);
  const code = typed ?? l(exercise.starter);

  const run = (html: string) => {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    return exercise.checks.map((check) => check.test(doc));
  };
  const results = useMemo(() => run(code), [code, exercise]);
  const solved = results.every(Boolean);

  const page = `<!DOCTYPE html><html lang="${lang}" dir="${lang === 'ar' ? 'rtl' : 'ltr'}"><style>body{font:16px/1.6 system-ui,sans-serif;margin:16px;color:#07313d;background:#fff}</style>${code}`;

  return (
    <>
      <div className="editor">
        <label htmlFor="html-editor">{t('yourCode')}</label>
        <textarea
          id="html-editor"
          dir="ltr"
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          value={code}
          onChange={(event) => {
            setTyped(event.target.value);
            if (run(event.target.value).every(Boolean)) onDone();
          }}
        />
        <span className="editor-title">{t('yourPage')}</span>
        {/* An empty sandbox: the student's page can't run scripts or reach the app. */}
        <iframe title={t('yourPage')} sandbox="" srcDoc={page} />
      </div>
      <ul className="checks" aria-live="polite">
        {exercise.checks.map((check, i) => (
          <li key={i} className={results[i] ? 'done' : undefined}>
            <span className="lesson-mark">{results[i] && <Icon name="check" size={16} />}</span>
            {l(check.label)}
          </li>
        ))}
      </ul>
      <p role="status" className="good">{solved && t('htmlRight')}</p>
    </>
  );
}

/** Wrong answers explain themselves and can be tried again. Only first tries count for the score. */
export function QuizQuestion({ question, number, onAnswered }: { question: Question; number: number; onAnswered: (firstTry: boolean) => void }) {
  const { t, l } = useI18n();
  const [tried, setTried] = useState<number[]>([]);
  const last = tried.at(-1);
  const solved = last !== undefined && question.options[last].correct === true;

  return (
    <fieldset className="question">
      <legend>
        {number}. <RichText text={l(question.text)} />
      </legend>
      {question.options.map((option, i) => {
        const wasTried = tried.includes(i);
        const state = wasTried ? (option.correct ? 'right' : 'wrong') : undefined;
        return (
          <button
            key={i}
            type="button"
            className={state ? `answer ${state}` : 'answer'}
            aria-pressed={wasTried}
            disabled={solved || wasTried}
            onClick={() => {
              setTried([...tried, i]);
              if (option.correct) onAnswered(tried.length === 0);
            }}
          >
            <span><RichText text={l(option.text)} /></span>
            {state && <Icon name={state === 'right' ? 'check' : 'close'} />}
          </button>
        );
      })}
      <p role="status" className={solved ? 'good' : 'bad'}>
        {last !== undefined && (
          <>
            {!solved && t('tryAgain')}
            <RichText text={l(question.options[last].why)} />
          </>
        )}
      </p>
    </fieldset>
  );
}
