'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { LANGUAGES, loadDictionary } from '@/lib/translations';
import type { Dictionary } from '@/lib/translations/types';
import { useLanguage } from './LanguageContext';

// Swaps visible English text for the selected language (Amharic, Spanish, French, Arabic, Chinese)
// and puts the original English back when the visitor switches to English.
// Works on every page, including server-rendered ones, without changing their markup.
// Mark any element with data-no-translate to leave it untouched.

const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA', 'CODE', 'PRE']);

const originalText = new WeakMap<Text, string>();
const originalPlaceholder = new WeakMap<Element, string>();
const touchedText = new Set<WeakRef<Text>>();
const touchedPlaceholders = new Set<WeakRef<Element>>();

function translate(dict: Dictionary, raw: string): string | null {
  const key = raw.replace(/\s+/g, ' ').trim();
  if (!key) return null;
  const direct = dict.text[key];
  if (direct) return direct;
  for (const [pattern, replacement] of dict.patterns ?? []) {
    if (pattern.test(key)) return key.replace(pattern, replacement);
  }
  return null;
}

function translateTextNode(dict: Dictionary, node: Text) {
  const parent = node.parentElement;
  if (!parent || SKIP_TAGS.has(parent.tagName) || parent.closest('[data-no-translate]')) return;
  const value = node.nodeValue ?? '';
  const out = translate(dict, value);
  if (!out) return;
  const lead = value.match(/^\s*/)?.[0] ?? '';
  const trail = value.match(/\s*$/)?.[0] ?? '';
  const next = lead + out + trail;
  if (next === value) return;
  originalText.set(node, value);
  touchedText.add(new WeakRef(node));
  node.nodeValue = next;
}

function translatePlaceholder(dict: Dictionary, el: Element) {
  const ph = el.getAttribute('placeholder');
  if (!ph) return;
  const out = dict.placeholders[ph.trim()];
  if (!out || out === ph) return;
  originalPlaceholder.set(el, ph);
  touchedPlaceholders.add(new WeakRef(el));
  el.setAttribute('placeholder', out);
}

function translateTree(dict: Dictionary, root: Node) {
  if (root.nodeType === Node.TEXT_NODE) {
    translateTextNode(dict, root as Text);
    return;
  }
  if (!(root instanceof Element)) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let n: Node | null;
  while ((n = walker.nextNode())) translateTextNode(dict, n as Text);
  if (root.hasAttribute('placeholder')) translatePlaceholder(dict, root);
  root.querySelectorAll('[placeholder]').forEach((el) => translatePlaceholder(dict, el));
}

function restoreAll() {
  touchedText.forEach((ref) => {
    const node = ref.deref();
    const original = node && originalText.get(node);
    if (node && original !== undefined) node.nodeValue = original;
  });
  touchedPlaceholders.forEach((ref) => {
    const el = ref.deref();
    const original = el && originalPlaceholder.get(el);
    if (el && original !== undefined) el.setAttribute('placeholder', original);
  });
  touchedText.clear();
  touchedPlaceholders.clear();
}

export function PageTranslator() {
  const { lang } = useLanguage();
  const pathname = usePathname();

  useEffect(() => {
    const info = LANGUAGES.find((l) => l.code === lang);
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;
    document.documentElement.dir = info?.dir ?? 'ltr';

    // Start from English every time, so switching between two languages works cleanly.
    restoreAll();
    if (lang === 'en') return;

    let cancelled = false;
    let observer: MutationObserver | null = null;

    loadDictionary(lang).then((dict) => {
      if (cancelled) return;
      translateTree(dict, document.body);

      // Keep translating as React renders new content (page changes, form steps, carousels, accordions).
      observer = new MutationObserver((mutations) => {
        for (const m of mutations) {
          if (m.type === 'characterData') translateTextNode(dict, m.target as Text);
          else if (m.type === 'attributes') translatePlaceholder(dict, m.target as Element);
          else m.addedNodes.forEach((node) => translateTree(dict, node));
        }
      });
      observer.observe(document.body, {
        childList: true,
        subtree: true,
        characterData: true,
        attributes: true,
        attributeFilter: ['placeholder'],
      });
    });

    return () => {
      cancelled = true;
      observer?.disconnect();
    };
  }, [lang, pathname]);

  return null;
}
