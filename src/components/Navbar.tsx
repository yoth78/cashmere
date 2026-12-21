'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, CalendarCheck } from 'lucide-react';
import { useLanguage } from './LanguageContext';
import { LanguageMenu } from './LanguageMenu';

export function Navbar() {
  const pathname = usePathname();
  const { lang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  // Switches to the compact (☰) layout when the full menu doesn't fit, e.g. longer words in another language.
  const [compact, setCompact] = useState(false);
  const rowRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);

  // Try the full layout again whenever the language or window width changes.
  useEffect(() => {
    setCompact(false);
  }, [lang]);
  useEffect(() => {
    const reset = () => setCompact(false);
    window.addEventListener('resize', reset);
    return () => window.removeEventListener('resize', reset);
  }, []);

  // While the full layout is showing, fall back to compact if anything overflows
  // (re-checked when translated text is swapped in).
  useEffect(() => {
    if (compact) return;
    const row = rowRef.current;
    const nav = navRef.current;
    if (!row || !nav) return;
    const check = () => {
      if (getComputedStyle(nav).display === 'none') return;
      if (row.scrollWidth > row.clientWidth + 1 || nav.scrollWidth > nav.clientWidth + 1) {
        setCompact(true);
      }
    };
    check();
    const mo = new MutationObserver(check);
    mo.observe(row, { subtree: true, childList: true, characterData: true });
    const ro = new ResizeObserver(check);
    ro.observe(row);
    return () => {
      mo.disconnect();
      ro.disconnect();
    };
  }, [compact, lang]);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const navLinks = [
    { href: '/', label: t.navHome },
    { href: '/services', label: t.navServices },
    { href: '/portfolio', label: t.navPortfolio },
    { href: '/packages', label: t.navPackages },
    { href: '/about', label: t.navAbout },
    { href: '/faq', label: t.navFaq },
    { href: '/contact', label: t.navContact },
  ];

  // Navbar is not sticky: it sits at the top of the page and scrolls away with the content.
  const isHomeTop = pathname === '/';

  return (
    <>
      <header
        className={`absolute top-0 inset-x-0 z-50 transition-all duration-300 ${
          isHomeTop
            ? 'bg-emerald-brand/85 backdrop-blur-md border-b border-emerald-border/40 text-ivory'
            : 'bg-ivory/95 backdrop-blur-md border-b border-cashmere-sand/50 text-emerald-brand shadow-sm'
        }`}
      >
        <div
          ref={rowRef}
          className="max-w-7xl mx-auto px-5 sm:px-8 h-24 sm:h-28 flex items-center justify-between gap-4"
        >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0 group" aria-label="Cashmere Events Home">
            <img
              src={
                isHomeTop
                  ? '/images/brand/cashmere-logo-light.png'
                  : '/images/brand/cashmere-logo-dark.png'
              }
              alt="Cashmere Events"
              className="h-14 sm:h-[72px] xl:h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            ref={navRef}
            className={`${compact ? 'hidden' : 'hidden xl:flex'} flex-1 min-w-0 items-center justify-evenly gap-4 mx-6`}
            aria-label="Primary Navigation"
          >
            {navLinks.map((item) => {
              const active =
                item.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative text-[13px] tracking-[0.04em] whitespace-nowrap uppercase font-semibold transition-colors duration-200 py-1 ${
                    active
                      ? isHomeTop
                        ? 'text-cashmere-blush'
                        : 'text-cashmere-bronze'
                      : isHomeTop
                        ? 'text-ivory hover:text-cashmere-blush'
                        : 'text-ink-body hover:text-emerald-brand'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      className={`absolute left-0 right-0 -bottom-0.5 h-px ${
                        isHomeTop ? 'bg-cashmere-blush' : 'bg-cashmere-bronze'
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right controls: Language switcher + Book CTA */}
          <div className={`${compact ? 'hidden' : 'hidden xl:flex'} shrink-0 items-center gap-10`}>
            <LanguageMenu dark={isHomeTop} />

            <Link
              href="/booking"
              className={`btn-glint inline-flex items-center gap-2 px-4 py-3 text-[13px] whitespace-nowrap uppercase tracking-[0.1em] font-semibold transition-all duration-300 ${
                isHomeTop
                  ? 'bg-cashmere-blush text-emerald-brand hover:bg-cashmere-blushHover'
                  : 'bg-emerald-brand text-ivory hover:bg-emerald-deep'
              }`}
            >
              <CalendarCheck className="w-3.5 h-3.5" />
              <span>{t.bookCta}</span>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className={`${compact ? 'flex' : 'flex xl:hidden'} items-center gap-3`}>
            <LanguageMenu dark={isHomeTop} />
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle Menu"
              className="p-2"
            >
              {mobileOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className={`${compact ? '' : 'xl:hidden'} bg-emerald-brand text-ivory border-t border-emerald-border px-6 py-6 space-y-4`}>
            <div className="grid grid-cols-2 gap-3">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`py-2.5 text-base font-medium tracking-wide border-b border-emerald-border/40 ${
                    pathname === item.href ? 'text-cashmere-blush font-semibold' : 'text-ivory'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <Link
              href="/booking"
              className="w-full inline-flex items-center justify-center gap-2 bg-cashmere-blush text-emerald-brand py-3 text-xs uppercase tracking-[0.16em] font-semibold"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>{t.bookCta}</span>
            </Link>
          </div>
        )}
      </header>
      {lang === 'am' && t.amharicNotice && (
        <div className="absolute top-24 sm:top-28 inset-x-0 z-40 bg-cashmere-blush/95 text-emerald-brand text-[11px] text-center py-1 px-4 border-b border-cashmere-sand">
          {t.amharicNotice}
        </div>
      )}
    </>
  );
}
