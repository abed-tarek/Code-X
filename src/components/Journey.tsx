import { useState, type ReactNode } from 'react';
import { useI18n } from '../i18n';
import type { StringKey } from '../i18n/strings';
import { Icon } from './Icon';

/** A drawing the student moves through step by step, with a caption for each step. */
export function Journey({ steps, viewBox, children }: { steps: StringKey[]; viewBox: string; children: (step: number) => ReactNode }) {
  const { t } = useI18n();
  const [step, setStep] = useState(0);
  const caption = t(steps[step]);
  return (
    <figure className="figure journey-figure">
      <svg viewBox={viewBox} role="img" aria-label={caption}>
        {children(step)}
      </svg>
      <p role="status">{caption}</p>
      <div className="actions between">
        <button type="button" className="button quiet" disabled={step === 0} onClick={() => setStep(step - 1)}>
          <Icon name="back" /> {t('back')}
        </button>
        <span className="small">{t('robotRunning', { n: step + 1, total: steps.length })}</span>
        <button type="button" className="button" disabled={step === steps.length - 1} onClick={() => setStep(step + 1)}>
          {t('next')} <Icon name="forward" />
        </button>
      </div>
    </figure>
  );
}
