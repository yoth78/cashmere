'use client';

import React from 'react';
import Link from 'next/link';
import { CalendarCheck } from 'lucide-react';
import { useLanguage } from './LanguageContext';
import { SparkleGlint } from './SparkleAccent';

export function HomeHeroClient() {
  const { t } = useLanguage();

  return (
    <section className="relative bg-emerald-brand text-ivory overflow-hidden -mt-24 sm:-mt-28 pt-24 sm:pt-28">
      {/* Editorial subtle backdrop image + dark pine gradient */}
      <div className="absolute inset-0">
        <img
          src="/images/brand/events/jetour-vehicle-unveil.jpg"
          alt="Corporate event production by Cashmere Events in Addis Ababa"
          className="w-full h-full object-cover opacity-25 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-deep via-emerald-brand/92 to-emerald-brand/75" />
      </div>

      {/* Subtle architectural frame lines inspired by the Company Profile cover */}
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-24 sm:py-28 lg:py-36 lg:min-h-[78vh] flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-9 space-y-7 animate-fadeUp">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 border border-emerald-border bg-emerald-deep/60 text-cashmere-blush text-xs sm:text-[13px] font-medium uppercase tracking-[0.2em]">
              <SparkleGlint tone="blush" className="w-2.5 h-2.5" animate />
              <span>{t.corporateBadge}</span>
            </div>

            <div className="space-y-3">
              <p className="font-serif italic text-cashmere-blush text-xl sm:text-2xl tracking-wide">
                {t.tagline}
              </p>
              <h1 className="font-serif text-4xl sm:text-6xl lg:text-[64px] leading-[1.05] font-medium text-ivory tracking-tight">
                {t.heroHeadline}
              </h1>
            </div>

            <p className="text-lg sm:text-xl text-ivory/90 max-w-2xl leading-relaxed">
              {t.heroSub}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/booking"
                className="btn-glint inline-flex items-center gap-2.5 bg-cashmere-blush text-emerald-brand hover:bg-cashmere-blushHover px-8 py-4 text-sm uppercase tracking-[0.18em] font-semibold transition-all duration-300 shadow-editorial"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>{t.bookCta}</span>
              </Link>
            </div>

            <div className="pt-4 border-t border-emerald-border/50 max-w-xl">
              <p className="font-serif text-xl sm:text-2xl text-ivory">
                Trusted by IBM, Jetour &amp; Embassies
              </p>
              <p className="text-sm text-ivory/70 mt-1">
                Previously delivered for USAID and KOICA
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
