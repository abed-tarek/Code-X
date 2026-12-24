import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { strings, type StringKey } from './strings';
import { readSaved, writeSaved } from '../storage';

export type Lang = 'en' | 'ar';

/** Any piece of content that exists in both languages. */
export interface Localized<T = string> {
  en: T;
  ar: T;
}

type CountForms = Partial<Record<Intl.LDMLPluralRule, string>> & { other: string };

interface I18n {
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** Interface text by key, with {name} placeholders filled in. */
  t: (key: StringKey, vars?: Record<string, string | number>) => string;
  /** Picks the current language from a localized value. */
  l: <T>(value: Localized<T>) => T;
  /** A number with its noun, using the plural rules of the language. */
  count: (n: number, noun: keyof typeof nouns) => string;
}

// Arabic changes the noun for one, two, few (3 to 10) and many (11 to 99).
const nouns = {
  lesson: {
    en: { one: '1 lesson', other: '{n} lessons' },
    ar: { zero: 'لا دروس', one: 'درس واحد', two: 'درسان', few: '{n} دروس', many: '{n} درسًا', other: '{n} درس' },
  },
  stage: {
    en: { one: '1 stage', other: '{n} stages' },
    ar: { zero: 'لا مراحل', one: 'مرحلة واحدة', two: 'مرحلتان', few: '{n} مراحل', many: '{n} مرحلة', other: '{n} مرحلة' },
  },
  minute: {
    en: { one: '1 minute', other: '{n} minutes' },
    ar: { zero: 'أقل من دقيقة', one: 'دقيقة واحدة', two: 'دقيقتان', few: '{n} دقائق', many: '{n} دقيقة', other: '{n} دقيقة' },
  },
  hour: {
    en: { one: '1 hour', other: '{n} hours' },
    ar: { zero: 'أقل من ساعة', one: 'ساعة واحدة', two: 'ساعتان', few: '{n} ساعات', many: '{n} ساعة', other: '{n} ساعة' },
  },
  day: {
    en: { one: '1 day', other: '{n} days' },
    ar: { zero: '0 يوم', one: 'يوم واحد', two: 'يومان', few: '{n} أيام', many: '{n} يومًا', other: '{n} يوم' },
  },
  week: {
    en: { one: '1 week', other: '{n} weeks' },
    ar: { zero: 'أقل من أسبوع', one: 'أسبوع واحد', two: 'أسبوعين', few: '{n} أسابيع', many: '{n} أسبوعًا', other: '{n} أسبوع' },
  },
  month: {
    en: { one: '1 month', other: '{n} months' },
    ar: { zero: 'أقل من شهر', one: 'شهر واحد', two: 'شهرين', few: '{n} أشهر', many: '{n} شهرًا', other: '{n} شهر' },
  },
} satisfies Record<string, Localized<CountForms>>;

export function formatCount(lang: Lang, n: number, noun: keyof typeof nouns): string {
  const forms: CountForms = nouns[noun][lang];
  const form = forms[new Intl.PluralRules(lang).select(n)] ?? forms.other;
  return form.replace('{n}', String(n));
}

const I18nContext = createContext<I18n | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    const saved = readSaved('lang');
    if (saved === 'en' || saved === 'ar') return saved;
    return /^ar\b/i.test(navigator.language) ? 'ar' : 'en';
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    writeSaved('lang', next);
    setLangState(next);
  }, []);

  const value = useMemo<I18n>(
    () => ({
      lang,
      setLang,
      t: (key, vars) =>
        strings[key][lang].replace(/\{(\w+)\}/g, (match, name: string) => String(vars?.[name] ?? match)),
      l: (localized) => localized[lang],
      count: (n, noun) => formatCount(lang, n, noun),
    }),
    [lang, setLang],
  );

  return <I18nContext value={value}>{children}</I18nContext>;
}

export function useI18n(): I18n {
  const value = useContext(I18nContext);
  if (!value) throw new Error('useI18n must be used inside I18nProvider');
  return value;
}
