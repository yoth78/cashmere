'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { UI_TRANSLATIONS } from '@/lib/data';
import { isLangCode, type LangCode } from '@/lib/translations';

export type { LangCode } from '@/lib/translations';

type UiStrings = Record<keyof (typeof UI_TRANSLATIONS)['en'], string>;

interface LanguageContextValue {
  lang: LangCode;
  setLang: (lang: LangCode) => void;
  t: UiStrings;
}

// Navbar/hero strings: Amharic has its own set; other languages start from English
// and are translated on the page by PageTranslator.
function uiStringsFor(lang: LangCode): UiStrings {
  return lang === 'am' ? UI_TRANSLATIONS.am : UI_TRANSLATIONS.en;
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
    if (isLangCode(saved)) setLangState(saved);
  }, []);

  const setLang = (next: LangCode) => {
    setLangState(next);
    window.localStorage.setItem('cashmere_lang', next);
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: uiStringsFor(lang) }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
