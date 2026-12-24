import type { ReactNode } from 'react';
import { useI18n } from '../i18n';
import { Icon } from './Icon';

interface Item {
  id: string;
  /** Plain text, used to name the buttons. */
  label: string;
  content?: ReactNode;
  className?: string;
}

/** A list whose items move with buttons, so it works by touch, mouse and keyboard. */
export function OrderList({ items, onMove, disabled }: { items: Item[]; onMove: (from: number, to: number) => void; disabled?: boolean }) {
  const { t } = useI18n();
  return (
    <ol className="order-list">
      {items.map((item, i) => (
        <li key={item.id} className={item.className}>
          <span className="order-text">{item.content ?? item.label}</span>
          <button type="button" disabled={disabled || i === 0} onClick={() => onMove(i, i - 1)} aria-label={t('moveUp', { step: item.label })}>
            <Icon name="up" size={18} />
          </button>
          <button type="button" disabled={disabled || i === items.length - 1} onClick={() => onMove(i, i + 1)} aria-label={t('moveDown', { step: item.label })}>
            <Icon name="down" size={18} />
          </button>
        </li>
      ))}
    </ol>
  );
}

export function moved<T>(list: T[], from: number, to: number): T[] {
  const next = [...list];
  next.splice(to, 0, ...next.splice(from, 1));
  return next;
}
