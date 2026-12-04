'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { UI_TRANSLATIONS } from '@/lib/data';

export type LangCode = 'en' | 'am';

interface LanguageContextValue {
  lang: LangCode;
  setLang: (lang: LangCode) => void;
  t: (typeof UI_TRANSLATIONS)['en'] | (typeof UI_TRANSLATIONS)['am'];
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  setLang: () => {},
  t: UI_TRANSLATIONS.en,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<LangCode>('en');

  useEffect(() => {
    const saved = window.localStorage.getItem('cashmere_lang');
    if (saved === 'am' || saved === 'en') {
      setLangState(saved);
    }
  }, []);

  const setLang = (next: LangCode) => {
    setLangState(next);
    window.localStorage.setItem('cashmere_lang', next);
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: UI_TRANSLATIONS[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
