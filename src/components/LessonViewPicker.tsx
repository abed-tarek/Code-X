import { useId } from 'react';
import { lessonViews, viewNames, type LessonView } from '../data/lessonView';
import { useI18n } from '../i18n';

/** The student's choice of what lessons show. */
export function LessonViewPicker({ view, onChange }: { view: LessonView; onChange: (view: LessonView) => void }) {
  const { t } = useI18n();
  const id = useId();
  return (
    <div className="view-picker">
      <label htmlFor={id}>{t('viewLabel')}</label>
      <select
        id={id}
        value={view}
        onChange={(event) => {
          const chosen = lessonViews.find((one) => one === event.target.value);
          if (chosen) onChange(chosen);
        }}
      >
        {lessonViews.map((one) => <option key={one} value={one}>{t(viewNames[one])}</option>)}
      </select>
    </div>
  );
}
