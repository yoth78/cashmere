'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, CalendarCheck, MessageCircle } from 'lucide-react';
import { BRAND_CONTACT } from '@/lib/data';
import { useLanguage } from './LanguageContext';
import { SparkleGlint } from './SparkleAccent';

export function HomeHeroClient() {
  const { t } = useLanguage();
  const whatsappHref = `https://wa.me/${BRAND_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    'Hello Cashmere Events, we are planning a corporate event and would like to schedule a consultation.'
  )}`;

  return (
    <section className="relative bg-emerald-brand text-ivory overflow-hidden -mt-20 pt-20">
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
      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-7 animate-fadeUp">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 border border-emerald-border bg-emerald-deep/60 text-cashmere-blush text-[11px] uppercase tracking-[0.22em]">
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

            <p className="text-base sm:text-lg text-ivory/82 max-w-2xl leading-relaxed font-light">
              {t.heroSub}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/booking"
                className="btn-glint inline-flex items-center gap-2.5 bg-cashmere-blush text-emerald-brand hover:bg-cashmere-blushHover px-7 py-4 text-xs uppercase tracking-[0.18em] font-semibold transition-all duration-300 shadow-editorial"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>{t.bookCta}</span>
              </Link>

              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2.5 border border-cashmere-blush/50 text-ivory hover:border-cashmere-blush hover:text-cashmere-blush px-7 py-4 text-xs uppercase tracking-[0.18em] font-semibold transition-all duration-300"
              >
                <span>{t.viewPortfolio}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-cashmere-blush/90 hover:text-cashmere-blush px-3 py-3 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.whatsappCta}</span>
              </a>
            </div>
          </div>

          {/* Asymmetrical Editorial Photo Collage */}
          <div className="lg:col-span-5 relative">
            <div className="relative border border-emerald-border/70 p-3 bg-emerald-deep/40 backdrop-blur-sm">
              <img
                src="/images/brand/events/usaid-launch-1.jpg"
                alt="Institutional launch produced in Addis Ababa"
                className="w-full aspect-[4/5] object-cover"
              />
              <div className="absolute -bottom-6 -left-6 hidden sm:block w-52 bg-ivory text-emerald-brand p-4 shadow-editorial border border-cashmere-sand">
                <p className="text-[10px] uppercase tracking-[0.22em] text-cashmere-bronze font-semibold mb-1">
                  Addis Ababa · Ethiopia
                </p>
                <p className="font-serif text-lg leading-snug">
                  Trusted by USAID, IBM, KOICA, Jetour & Embassies
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
