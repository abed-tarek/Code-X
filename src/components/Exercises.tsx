import { useState } from 'react';
import type { OrderExercise, Question } from '../data/types';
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
