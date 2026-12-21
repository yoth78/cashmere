import type { Dictionary } from './types';

export type LangCode = 'en' | 'am' | 'es' | 'fr' | 'ar' | 'zh';

export const LANGUAGES: Array<{ code: LangCode; label: string; short: string; dir: 'ltr' | 'rtl' }> = [
  { code: 'en', label: 'English', short: 'EN', dir: 'ltr' },
  { code: 'am', label: 'አማርኛ', short: 'አማ', dir: 'ltr' },
  { code: 'es', label: 'Español', short: 'ES', dir: 'ltr' },
  { code: 'fr', label: 'Français', short: 'FR', dir: 'ltr' },
  { code: 'ar', label: 'العربية', short: 'ع', dir: 'rtl' },
  { code: 'zh', label: '中文', short: '中文', dir: 'ltr' },
];

export function isLangCode(value: unknown): value is LangCode {
  return LANGUAGES.some((l) => l.code === value);
}

// Each dictionary is loaded only when a visitor picks that language.
export function loadDictionary(lang: Exclude<LangCode, 'en'>): Promise<Dictionary> {
  switch (lang) {
    case 'am':
      return import('./am').then((m) => m.default);
    case 'es':
      return import('./es').then((m) => m.default);
    case 'fr':
      return import('./fr').then((m) => m.default);
    case 'ar':
      return import('./ar').then((m) => m.default);
    case 'zh':
      return import('./zh').then((m) => m.default);
  }
}
