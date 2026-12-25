import { Icon } from './Icon';
import { RichText } from './RichText';

/** What an exercise asks for, ticked off as the student gets there. */
export function Goals({ goals }: { goals: { label: string; done: boolean }[] }) {
  return (
    <ul className="checks" aria-live="polite">
      {goals.map(({ label, done }) => (
        <li key={label} className={done ? 'done' : undefined}>
          <span className="lesson-mark">{done && <Icon name="check" size={16} />}</span>
          <span><RichText text={label} /></span>
        </li>
      ))}
    </ul>
  );
}
