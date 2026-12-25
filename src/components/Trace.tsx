import { Highlight } from 'prism-react-renderer';
import { useState } from 'react';
import type { TraceStep } from '../data/types';
import { useI18n } from '../i18n';
import { codeTheme } from './CodeBlock';
import { Icon } from './Icon';
import { RichText } from './RichText';

/** Walks through a program one line at a time and shows what the computer remembers. */
export function Trace({ code, steps }: { code: string; steps: TraceStep[] }) {
  const { t, l } = useI18n();
  const [step, setStep] = useState(0);
  const past = steps.slice(0, step + 1);
  const memory = Object.entries(Object.assign({}, ...past.map(({ set }) => set)) as Record<string, string | null>).filter(([, value]) => value !== null);
  const output = past.flatMap(({ out }) => out ?? []);
  const { line, set, note } = steps[step];
  return (
    <figure className="figure trace">
      <Highlight code={code} language="javascript" theme={codeTheme}>
        {({ tokens, getTokenProps }) => (
          <pre dir="ltr" tabIndex={0}>
            {tokens.map((parts, i) => (
              <div key={i} className={i + 1 === line ? 'now' : undefined}>
                <span className="line-number" aria-hidden="true">{i + 1}</span>
                {parts.map((token, j) => (
                  <span key={j} {...getTokenProps({ token })} />
                ))}
              </div>
            ))}
          </pre>
        )}
      </Highlight>
      <div className="trace-state">
        <div>
          <strong>{t('traceMemory')}</strong>
          <div className="boxes" dir="ltr">
            {memory.map(([name, value]) => (
              <span key={name} className={set && name in set ? 'box new' : 'box'}><small>{name}</small> {value}</span>
            ))}
            {memory.length === 0 && <span className="small">{t('traceEmpty')}</span>}
          </div>
        </div>
        <div>
          <strong>{t('codeOutput')}</strong>
          <pre dir="ltr">{output.join('\n')}</pre>
        </div>
      </div>
      <p role="status"><RichText text={l(note)} /></p>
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
