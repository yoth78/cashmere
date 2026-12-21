'use client';

import React from 'react';
import Link from 'next/link';
import { CalendarCheck, ImageIcon } from 'lucide-react';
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
          <div className="lg:col-span-7 space-y-7 animate-fadeUp">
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
          </div>

          {/* Asymmetrical Editorial Photo Collage */}
          <div className="lg:col-span-5 relative">
            <div className="relative border border-emerald-border/70 p-3 bg-emerald-deep/40 backdrop-blur-sm">
              {/* Placeholder frame: photo to be supplied by Cashmere */}
              <div
                className="w-full aspect-[4/5] border border-dashed border-cashmere-blush/40 bg-emerald-deep/50 flex flex-col items-center justify-center gap-3 text-cashmere-blush/60"
                aria-label="Image coming soon"
              >
                <ImageIcon className="w-10 h-10" strokeWidth={1.25} />
                <span className="text-xs uppercase tracking-[0.22em]">Image coming soon</span>
              </div>
              <div className="absolute -bottom-6 -left-6 hidden sm:block w-64 bg-ivory text-emerald-brand p-4 shadow-editorial border border-cashmere-sand">
                <p className="text-xs uppercase tracking-[0.2em] text-cashmere-bronze font-semibold mb-1.5">
                  Addis Ababa · Ethiopia
                </p>
                <p className="font-serif text-xl font-semibold leading-snug">
                  Trusted by IBM, Jetour & Embassies
                </p>
                <p className="text-xs text-ink-muted mt-1.5 leading-snug">
                  Previously delivered for USAID and KOICA
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
