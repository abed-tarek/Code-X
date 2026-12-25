import { useState } from 'react';
import type { BitsExercise } from '../data/types';
import { useI18n } from '../i18n';
import { Icon } from './Icon';

const places = [128, 64, 32, 16, 8, 4, 2, 1];

/** Eight switches that together hold one number from 0 to 255. */
function Switches({ value, onChange }: { value: number; onChange: (value: number) => void }) {
  const { t } = useI18n();
  // Numbers are written from the left in Arabic too, so the biggest stays there.
  return (
    <div className="bits" dir="ltr">
      {places.map((place) => {
        const on = (value & place) !== 0;
        return (
          <button key={place} type="button" aria-pressed={on} aria-label={t(on ? 'bitOn' : 'bitOff', { n: place })} onClick={() => onChange(value ^ place)}>
            <strong>{on ? 1 : 0}</strong>
            <small>{place}</small>
          </button>
        );
      })}
    </div>
  );
}

/** One byte, read in three different ways at once. */
export function ByteFigure() {
  const { t } = useI18n();
  const [value, setValue] = useState(65);
  const letter = value === 32 ? t('byteSpace') : value > 32 && value < 127 ? String.fromCharCode(value) : t('byteNoLetter');
  return (
    <figure className="figure">
      <Switches value={value} onChange={setValue} />
      <dl className="byte" aria-live="polite">
        <div><dt>{t('byteNumber')}</dt><dd>{value}</dd></div>
        <div><dt>{t('byteLetter')}</dt><dd><bdi>{letter}</bdi></dd></div>
        <div><dt>{t('byteShade')}</dt><dd><i style={{ background: `rgb(${value} ${value} ${value})` }} /></dd></div>
      </dl>
    </figure>
  );
}

export function BitsTask({ exercise, onDone }: { exercise: BitsExercise; onDone: () => void }) {
  const { t, l } = useI18n();
  const [value, setValue] = useState(0);
  const [reached, setReached] = useState<number[]>([]);
  const solved = exercise.goals.every((goal) => reached.includes(goal.value));

  const change = (next: number) => {
    setValue(next);
    const isNew = !reached.includes(next) && exercise.goals.some((goal) => goal.value === next);
    if (!isNew) return;
    setReached([...reached, next]);
    if (reached.length + 1 === exercise.goals.length) onDone();
  };

  return (
    <>
      <Switches value={value} onChange={change} />
      <ul className="checks" aria-live="polite">
        {exercise.goals.map((goal) => {
          const done = reached.includes(goal.value);
          return (
            <li key={goal.value} className={done ? 'done' : undefined}>
              <span className="lesson-mark">{done && <Icon name="check" size={16} />}</span>
              {l(goal.label)}
            </li>
          );
        })}
      </ul>
      <p role="status" className="good">{solved && t('bitsRight')}</p>
    </>
  );
}
