import { useCallback, useEffect, useState } from 'react';
import { readSaved, writeSaved } from './storage';

export type Theme = 'dark' | 'light';

export function useTheme(): [Theme, () => void] {
  const [theme, setTheme] = useState<Theme>(() => (readSaved('theme') === 'light' ? 'light' : 'dark'));

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggle = useCallback(() => {
    const next = theme === 'dark' ? 'light' : 'dark';
    writeSaved('theme', next);
    setTheme(next);
  }, [theme]);

  return [theme, toggle];
}
