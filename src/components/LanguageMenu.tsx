'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { LANGUAGES } from '@/lib/translations';
import { useLanguage } from './LanguageContext';

// Language picker used in the navbar (desktop and mobile).
export function LanguageMenu({ dark }: { dark: boolean }) {
  const { lang, setLang } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const current = LANGUAGES.find((l) => l.code === lang) ?? LANGUAGES[0];

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', close);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', close);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative" data-no-translate>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Choose language"
        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
          dark
            ? 'border-emerald-border bg-emerald-deep/60 text-ivory hover:border-cashmere-blush'
            : 'border-cashmere-sand bg-ivory-soft text-emerald-brand hover:border-emerald-brand'
        }`}
      >
        <Globe className="w-3.5 h-3.5" />
        <span>{current.short}</span>
        <ChevronDown className={`w-3 h-3 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label="Language"
          className="absolute end-0 top-full mt-2 w-44 bg-ivory border border-cashmere-sand shadow-editorial py-1 z-[60]"
        >
          {LANGUAGES.map((l) => (
            <li key={l.code}>
              <button
                type="button"
                role="option"
                aria-selected={l.code === lang}
                lang={l.code}
                dir={l.dir}
                onClick={() => {
                  setLang(l.code);
                  setOpen(false);
                }}
                className={`w-full flex items-center justify-between gap-3 px-4 py-2.5 text-sm text-start transition-colors ${
                  l.code === lang
                    ? 'bg-emerald-brand/5 text-emerald-brand font-semibold'
                    : 'text-ink-body hover:bg-emerald-brand/5 hover:text-emerald-brand'
                }`}
              >
                <span>{l.label}</span>
                {l.code === lang && <Check className="w-4 h-4 shrink-0" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
