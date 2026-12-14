import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import enUS from '../locales/en-US.json';
import esUS from '../locales/es-US.json';

export type SupportedLocale = 'en-US' | 'es-US';
type Catalog = Record<string, string>;

const CATALOGS: Record<SupportedLocale, Catalog> = {
  'en-US': enUS,
  'es-US': esUS,
};

interface I18nContextValue {
  locale: SupportedLocale;
  setLocale: (loc: SupportedLocale) => void;
  t: (key: keyof typeof enUS | string) => string;
}

const I18nContext = createContext<I18nContextValue>({
  locale: 'en-US',
  setLocale: () => {},
  t: (k) => String(k),
});

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [locale, setLocaleState] = useState<SupportedLocale>(() => {
    try {
      const saved = window.localStorage.getItem('apple-clone-locale');
      if (saved === 'en-US' || saved === 'es-US') return saved;
    } catch {
      // Ignore
    }
    return 'en-US';
  });

  const setLocale = useCallback((next: SupportedLocale) => {
    setLocaleState(next);
    try {
      window.localStorage.setItem('apple-clone-locale', next);
    } catch {
      // Ignore
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = 'ltr';
  }, [locale]);

  const t = useCallback(
    (key: string) => {
      return CATALOGS[locale][key] ?? CATALOGS['en-US'][key] ?? key;
    },
    [locale]
  );

  return <I18nContext.Provider value={{ locale, setLocale, t }}>{children}</I18nContext.Provider>;
};

export const useI18n = () => useContext(I18nContext);
