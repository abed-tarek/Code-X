import { useState } from 'react';
import { useI18n } from '../i18n';

const rules = [
  { property: 'background', values: ['#ff7d5c', '#4cd9c5', '#ffd04d', '#ff8fb8'] },
  { property: 'border-radius', values: ['4px', '20px', '48px'] },
  { property: 'rotate', values: ['0deg', '-4deg', '6deg'] },
  { property: 'text-align', values: ['start', 'center', 'end'] },
] as const;

/** A tiny working stylesheet: every value is a button that moves to the next one. */
export function TryIt() {
  const { t } = useI18n();
  const [picked, setPicked] = useState([0, 1, 1, 0]);
  const value = (i: number) => rules[i].values[picked[i]];

  return (
    <div className="try">
      <div className="try-code" dir="ltr">
        <span className="c-coral">.card</span> <span className="c-dim">{'{'}</span>
        {rules.map((rule, i) => (
          <div key={rule.property} className="try-line">
            <span className="c-aqua">{rule.property}</span>
            <span className="c-dim">:</span>{' '}
            <button
              type="button"
              aria-label={t('tryChange', { property: rule.property, value: value(i) })}
              onClick={() => setPicked(picked.map((n, j) => (j === i ? (n + 1) % rule.values.length : n)))}
            >
              {rule.property === 'background' && <i style={{ background: value(i) }} />}
              {value(i)}
            </button>
            <span className="c-dim">;</span>
          </div>
        ))}
        <span className="c-dim">{'}'}</span>
      </div>
      <div className="try-result">
        <div
          className="try-card"
          style={{ background: value(0), borderRadius: value(1), rotate: value(2), textAlign: value(3) as 'start' }}
        >
          <strong>{t('tryShop')}</strong>
          <p>{t('tryShopText')}</p>
          <span>{t('tryShopButton')}</span>
        </div>
      </div>
    </div>
  );
}
