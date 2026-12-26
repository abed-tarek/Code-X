import { useId, useState } from 'react';
import type { InterviewExercise } from '../data/types';
import { useI18n } from '../i18n';
import { RichText } from './RichText';

/**
 * Answer out loud, then compare. Only the student can say how it went, so an
 * answer that missed most of the points simply comes back at the end.
 */
export function InterviewTask({ exercise, onDone }: { exercise: InterviewExercise; onDone: () => void }) {
  const { t, l } = useI18n();
  const id = useId();
  const total = exercise.questions.length;
  const [left, setLeft] = useState(() => exercise.questions.map((_, i) => i));
  const [notes, setNotes] = useState('');
  const [comparing, setComparing] = useState(false);
  const [said, setSaid] = useState<number[]>([]);

  if (left.length === 0) return <p role="status" className="good">{t('interviewDone')}</p>;

  const { ask, points, answer } = exercise.questions[left[0]];
  const enough = said.length * 2 >= l(points).length;
  const next = () => {
    const rest = enough ? left.slice(1) : [...left.slice(1), left[0]];
    setLeft(rest);
    setNotes('');
    setSaid([]);
    setComparing(false);
    if (rest.length === 0) onDone();
  };

  return (
    <div className="interview">
      <p className="small">{t('interviewCount', { n: total - left.length + 1, total })}</p>
      <h3 aria-live="polite"><RichText text={l(ask)} /></h3>
      <label htmlFor={`${id}-notes`}>{t('interviewNotes')}</label>
      <textarea id={`${id}-notes`} rows={3} dir="auto" value={notes} onChange={(event) => setNotes(event.target.value)} />
      {!comparing ? (
        <button type="button" className="button" onClick={() => setComparing(true)}>{t('interviewCompare')}</button>
      ) : (
        <>
          <fieldset>
            <legend>{t('interviewPoints')}</legend>
            {l(points).map((point, i) => (
              <label key={point}>
                <input type="checkbox" checked={said.includes(i)} onChange={() => setSaid(said.includes(i) ? said.filter((item) => item !== i) : [...said, i])} />
                <span><RichText text={point} /></span>
              </label>
            ))}
          </fieldset>
          <div className="note">
            <strong>{t('interviewExample')}</strong>
            <p>{l(answer)}</p>
          </div>
          {!enough && left.length > 1 && <p className="small">{t('interviewAgain')}</p>}
          <button type="button" className="button" onClick={next}>{t(!enough ? 'interviewLater' : left.length > 1 ? 'interviewNext' : 'interviewFinish')}</button>
        </>
      )}
    </div>
  );
}
