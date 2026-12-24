import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useAccount } from '../account/context';
import { useI18n } from '../i18n';
import { emptyProgress, type Progress } from './model';
import { browserStore, type ProgressStore } from './store';

interface ProgressValue {
  progress: Progress;
  /** False while the latest change has not reached the account yet. */
  saved: boolean;
  update: (change: (current: Progress) => Progress) => void;
}

const ProgressContext = createContext<ProgressValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const { service, account } = useAccount();
  const store = useMemo(() => (service && account ? service.progressStore(account) : browserStore), [service, account]);
  // A new key starts afresh, so one student never sees another's progress.
  return (
    <StoredProgress key={account?.id ?? 'visitor'} store={store}>
      {children}
    </StoredProgress>
  );
}

function StoredProgress({ children, store }: { children: ReactNode; store: ProgressStore }) {
  const { service } = useAccount();
  const { t } = useI18n();
  const [progress, setProgress] = useState<Progress | null>(null);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [saved, setSaved] = useState(true);
  const latest = useRef<Progress>(emptyProgress);

  const save = useCallback(() => {
    const sent = latest.current;
    const report = (ok: boolean) => latest.current === sent && setSaved(ok);
    store.save(sent).then(
      () => report(true),
      () => report(false),
    );
  }, [store]);

  useEffect(() => {
    let current = true;
    setFailed(false);
    store.load().then(
      (loaded) => {
        if (!current) return;
        latest.current = loaded;
        setProgress(loaded);
        // Sends anything the store picked up in this browser while loading.
        save();
      },
      () => current && setFailed(true),
    );
    return () => {
      current = false;
    };
  }, [store, save, attempt]);

  const update = useCallback(
    (change: (current: Progress) => Progress) => {
      latest.current = change(latest.current);
      setProgress(latest.current);
      save();
    },
    [save],
  );

  // Try again as soon as the connection is back.
  useEffect(() => {
    if (saved) return;
    window.addEventListener('online', save);
    return () => window.removeEventListener('online', save);
  }, [saved, save]);

  const value = useMemo(() => (progress ? { progress, saved, update } : null), [progress, saved, update]);

  if (value) return <ProgressContext value={value}>{children}</ProgressContext>;
  // Until the saved progress arrives, show nothing rather than an empty state.
  if (!failed) return null;
  return (
    <div className="message-page band" role="alert">
      <div className="wrap">
        <h1>{t('progressFailed')}</h1>
        <p className="lead">{t('progressFailedText')}</p>
        <div className="actions">
          <button type="button" className="button" onClick={() => setAttempt(attempt + 1)}>{t('retry')}</button>
          <button type="button" className="button quiet" onClick={() => void service?.signOut()}>{t('signOut')}</button>
        </div>
      </div>
    </div>
  );
}

export function useProgress(): ProgressValue {
  const value = useContext(ProgressContext);
  if (!value) throw new Error('useProgress must be used inside ProgressProvider');
  return value;
}
