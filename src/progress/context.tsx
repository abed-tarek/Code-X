import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { emptyProgress, type Progress } from './model';
import { browserStore, type ProgressStore } from './store';

interface ProgressValue {
  progress: Progress;
  update: (change: (current: Progress) => Progress) => void;
}

const ProgressContext = createContext<ProgressValue | null>(null);

export function ProgressProvider({ children, store = browserStore }: { children: ReactNode; store?: ProgressStore }) {
  const [progress, setProgress] = useState<Progress | null>(null);
  const latest = useRef<Progress>(emptyProgress);

  useEffect(() => {
    let current = true;
    void store.load().then((loaded) => {
      if (!current) return;
      latest.current = loaded;
      setProgress(loaded);
    });
    return () => {
      current = false;
    };
  }, [store]);

  const update = useCallback(
    (change: (current: Progress) => Progress) => {
      latest.current = change(latest.current);
      setProgress(latest.current);
      void store.save(latest.current);
    },
    [store],
  );

  const value = useMemo(() => (progress ? { progress, update } : null), [progress, update]);

  // Wait for the saved progress, so pages never flash an empty state first.
  if (!value) return null;
  return <ProgressContext value={value}>{children}</ProgressContext>;
}

export function useProgress(): ProgressValue {
  const value = useContext(ProgressContext);
  if (!value) throw new Error('useProgress must be used inside ProgressProvider');
  return value;
}
