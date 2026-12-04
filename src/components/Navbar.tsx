'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, CalendarCheck } from 'lucide-react';
import { useLanguage } from './LanguageContext';

export function Navbar() {
  const pathname = usePathname();
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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

  const isHomeTop = pathname === '/' && !scrolled;

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          isHomeTop
            ? 'bg-emerald-brand/85 backdrop-blur-md border-b border-emerald-border/40 text-ivory'
            : 'bg-ivory/95 backdrop-blur-md border-b border-cashmere-sand/50 text-emerald-brand shadow-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0 group" aria-label="Cashmere Events Home">
            <img
              src={
                isHomeTop
                  ? '/images/brand/cashmere-logo-light.png'
                  : '/images/brand/cashmere-logo-dark.png'
              }
              alt="Cashmere Events"
              className="h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
            {navLinks.map((item) => {
              const active =
                item.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative text-[13px] tracking-[0.06em] uppercase font-medium transition-colors duration-200 py-1 ${
                    active
                      ? isHomeTop
                        ? 'text-cashmere-blush'
                        : 'text-cashmere-bronze'
                      : isHomeTop
                        ? 'text-ivory/85 hover:text-cashmere-blush'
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
          <div className="hidden lg:flex items-center gap-4">
            <div
              className={`inline-flex items-center rounded-full border p-0.5 text-[11px] font-medium ${
                isHomeTop
                  ? 'border-emerald-border bg-emerald-deep/60 text-ivory'
                  : 'border-cashmere-sand bg-ivory-soft text-emerald-brand'
              }`}
              role="group"
              aria-label="Language switch"
            >
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2.5 py-1 rounded-full transition-colors ${
                  lang === 'en'
                    ? isHomeTop
                      ? 'bg-cashmere-blush text-emerald-brand'
                      : 'bg-emerald-brand text-ivory'
                    : 'opacity-75 hover:opacity-100'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('am')}
                className={`px-2.5 py-1 rounded-full transition-colors ${
                  lang === 'am'
                    ? isHomeTop
                      ? 'bg-cashmere-blush text-emerald-brand'
                      : 'bg-emerald-brand text-ivory'
                    : 'opacity-75 hover:opacity-100'
                }`}
                title="Amharic preview"
              >
                አማ
              </button>
            </div>

            <Link
              href="/booking"
              className={`btn-glint inline-flex items-center gap-2 px-5 py-2.5 text-xs uppercase tracking-[0.14em] font-semibold transition-all duration-300 ${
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
          <div className="flex lg:hidden items-center gap-3">
            <button
              type="button"
              onClick={() => setLang(lang === 'en' ? 'am' : 'en')}
              className={`px-2.5 py-1 text-[11px] font-semibold rounded-full border ${
                isHomeTop
                  ? 'border-emerald-border text-cashmere-blush'
                  : 'border-cashmere-sand text-emerald-brand'
              }`}
            >
              {lang === 'en' ? 'አማ' : 'EN'}
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle Menu"
              className="p-2"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-emerald-brand text-ivory border-t border-emerald-border px-6 py-6 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`py-2 text-sm tracking-wide border-b border-emerald-border/40 ${
                    pathname === item.href ? 'text-cashmere-blush font-semibold' : 'text-ivory/85'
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
      {lang === 'am' && (
        <div className="fixed top-20 inset-x-0 z-40 bg-cashmere-blush/95 text-emerald-brand text-[11px] text-center py-1 px-4 border-b border-cashmere-sand">
          {t.amharicNotice}
        </div>
      )}
    </>
  );
}
