import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { LANG_STORAGE_KEY, translations, type Lang, type Translations } from '../i18n/translations';

type LanguageContextType = {
  lang: Lang | null;
  setLang: (lang: Lang) => void;
  t: Translations;
  dir: 'ltr' | 'rtl';
};

const LanguageContext = createContext<LanguageContextType | null>(null);

const isLang = (value: string | null): value is Lang => value === 'en' || value === 'he';

const getInitialLang = (): Lang | null => {
  if (typeof window === 'undefined') return null;
  const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
  return isLang(stored) ? stored : null;
};

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const [lang, setLangState] = useState<Lang | null>(getInitialLang);

  useEffect(() => {
    const activeLang = lang ?? 'en';
    document.documentElement.lang = activeLang;
    document.documentElement.dir = lang === 'he' ? 'rtl' : 'ltr';
  }, [lang]);

  const setLang = (next: Lang) => {
    window.localStorage.setItem(LANG_STORAGE_KEY, next);
    setLangState(next);
  };

  const value = useMemo<LanguageContextType>(() => {
    const activeLang = lang ?? 'en';
    return {
      lang,
      setLang,
      t: translations[activeLang],
      dir: activeLang === 'he' ? 'rtl' : 'ltr',
    };
  }, [lang]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used inside LanguageProvider');
  }
  return context;
};
