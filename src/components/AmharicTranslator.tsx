'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { AM_PATTERNS, AM_PLACEHOLDERS, AM_TEXT } from '@/lib/amharic';
import { useLanguage } from './LanguageContext';

// Swaps visible English text for Amharic while the language is set to አማ,
// and puts the original English back when the visitor switches to EN.
// Works on every page (including server-rendered ones) without changing their markup.

const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA', 'CODE', 'PRE']);

// Original English for each node / input we changed, so EN can restore it.
const originalText = new WeakMap<Text, string>();
const originalPlaceholder = new WeakMap<Element, string>();
const touchedText = new Set<WeakRef<Text>>();
const touchedPlaceholders = new Set<WeakRef<Element>>();

function translate(raw: string): string | null {
  const key = raw.replace(/\s+/g, ' ').trim();
  if (!key) return null;
  const direct = AM_TEXT[key];
  if (direct) return direct;
  for (const [pattern, replacement] of AM_PATTERNS) {
    if (pattern.test(key)) return key.replace(pattern, replacement);
  }
  return null;
}

function translateTextNode(node: Text) {
  const parent = node.parentElement;
  if (!parent || SKIP_TAGS.has(parent.tagName) || parent.closest('[data-no-translate]')) return;
  const value = node.nodeValue ?? '';
  const am = translate(value);
  if (!am) return;
  const lead = value.match(/^\s*/)?.[0] ?? '';
  const trail = value.match(/\s*$/)?.[0] ?? '';
  const next = lead + am + trail;
  if (next === value) return;
  originalText.set(node, value);
  touchedText.add(new WeakRef(node));
  node.nodeValue = next;
}

function translatePlaceholder(el: Element) {
  const ph = el.getAttribute('placeholder');
  if (!ph) return;
  const am = AM_PLACEHOLDERS[ph.trim()];
  if (!am || am === ph) return;
  originalPlaceholder.set(el, ph);
  touchedPlaceholders.add(new WeakRef(el));
  el.setAttribute('placeholder', am);
}

function translateTree(root: Node) {
  if (root.nodeType === Node.TEXT_NODE) {
    translateTextNode(root as Text);
    return;
  }
  if (!(root instanceof Element)) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let n: Node | null;
  while ((n = walker.nextNode())) translateTextNode(n as Text);
  if (root.hasAttribute('placeholder')) translatePlaceholder(root);
  root.querySelectorAll('[placeholder]').forEach(translatePlaceholder);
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

export function AmharicTranslator() {
  const { lang } = useLanguage();
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.lang = lang === 'am' ? 'am' : 'en';
    if (lang !== 'am') {
      restoreAll();
      return;
    }

    translateTree(document.body);

    // Keep translating as React renders new content (page changes, form steps, carousels, accordions).
    const observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.type === 'characterData') translateTextNode(m.target as Text);
        else if (m.type === 'attributes') translatePlaceholder(m.target as Element);
        else m.addedNodes.forEach(translateTree);
      }
    });
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ['placeholder'],
    });
    return () => observer.disconnect();
  }, [lang, pathname]);

  return null;
}
