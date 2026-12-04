import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  Briefcase,
  CalendarCheck,
  Check,
  Compass,
  Mic2,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  CORE_SERVICES,
  PLANNING_SCOPES,
  THIRTEEN_CAPABILITIES,
} from '@/lib/data';
import { getServicePrices } from '@/lib/db';
import { EditorialDivider, SectionEyebrow } from '@/components/SparkleAccent';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Corporate Event Services',
  description:
    'Launch events, opening ceremonies, corporate workshops, trainings, conferences, briefings, and team building in Addis Ababa and across Ethiopia.',
};

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  Sparkles: <Sparkles className="w-5 h-5" />,
  Award: <Award className="w-5 h-5" />,
  Compass: <Compass className="w-5 h-5" />,
  Briefcase: <Briefcase className="w-5 h-5" />,
  Mic2: <Mic2 className="w-5 h-5" />,
  Users: <Users className="w-5 h-5" />,
};

export default function ServicesPage() {
  const dynamicPrices = getServicePrices();

  return (
    <div className="bg-ivory">
      {/* Page Header */}
      <section className="bg-emerald-brand text-ivory py-20 sm:py-24 border-b border-emerald-border/50">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl space-y-5">
            <SectionEyebrow label="Corporate & Institutional Services" dark />
            <h1 className="font-serif text-4xl sm:text-6xl leading-tight">
              Purpose-Built Event Production for Companies & Organizations
            </h1>
            <p className="text-base sm:text-lg text-ivory/80 leading-relaxed">
              Cashmere Events operates exclusively in the corporate, institutional, and NGO space.
              We do not undertake weddings, birthdays, or private social gatherings—allowing every
              process, vendor standard, and protocol checklist to serve organizational excellence.
            </p>
          </div>
        </div>
      </section>

      {/* Core Services (6) */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <SectionEyebrow label="Core Event Formats" />
            <h2 className="font-serif text-3xl sm:text-5xl text-emerald-brand">
              Six Specialized Corporate Disciplines
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {CORE_SERVICES.map((service) => {
              const priceLabel = dynamicPrices[service.id] || service.defaultPriceRange;
              return (
                <div
                  key={service.id}
                  id={service.slug}
                  className="bg-ivory-card border border-cashmere-sand/60 p-8 sm:p-10 shadow-card flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 mb-6">
                      <div className="w-12 h-12 flex items-center justify-center bg-emerald-brand text-cashmere-blush">
                        {SERVICE_ICONS[service.iconName] || <Sparkles className="w-5 h-5" />}
                      </div>
                      <div className="text-right">
                        <span className="block text-[10px] uppercase tracking-[0.22em] text-ink-muted">
                          Starting Range
                        </span>
                        <span className="text-sm font-semibold text-cashmere-bronze">
                          {priceLabel}
                        </span>
                      </div>
                    </div>

                    <h3 className="font-serif text-3xl text-emerald-brand mb-3">
                      {service.title}
                    </h3>
                    <p className="text-sm text-ink-body leading-relaxed mb-6">
                      {service.description}
                    </p>

                    <EditorialDivider className="my-5" />

                    <p className="text-[11px] uppercase tracking-[0.22em] text-emerald-brand font-semibold mb-3">
                      What’s Included
                    </p>
                    <ul className="space-y-2.5 text-sm text-ink-body mb-8">
                      {service.included.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <Check className="w-4 h-4 text-cashmere-bronze shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-cashmere-sand/40">
                    <Link
                      href={`/booking?eventType=${encodeURIComponent(service.title)}`}
                      className="btn-glint inline-flex items-center gap-2 bg-emerald-brand text-ivory hover:bg-emerald-deep px-6 py-3 text-xs uppercase tracking-[0.16em] font-semibold transition-colors"
                    >
                      <CalendarCheck className="w-4 h-4" />
                      <span>Book a Consultation</span>
                    </Link>
                    <Link
                      href="/packages"
                      className="text-xs uppercase tracking-[0.16em] font-semibold text-cashmere-bronze hover:text-emerald-brand inline-flex items-center gap-1"
                    >
                      <span>Estimate Cost</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Planning Scope (3 Tiers) */}
      <section className="py-20 bg-ivory-soft border-y border-cashmere-sand/50">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <SectionEyebrow label="Engagement Models" />
            <h2 className="font-serif text-3xl sm:text-5xl text-emerald-brand">
              Flexible Planning Scope
            </h2>
            <p className="text-sm sm:text-base text-ink-body">
              Whether your organization needs full turnkey stewardship or focused day-of stage
              command, choose the engagement depth that fits your internal team.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {PLANNING_SCOPES.map((scope) => (
              <div
                key={scope.id}
                className="bg-ivory-card border border-cashmere-sand/70 p-8 shadow-card flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] uppercase tracking-[0.22em] text-cashmere-bronze font-semibold">
                    {scope.priceModifierLabel}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl text-emerald-brand mt-2 mb-1">
                    {scope.title}
                  </h3>
                  <p className="text-xs text-ink-muted mb-4">{scope.subtitle}</p>
                  <p className="text-sm text-ink-body leading-relaxed mb-6">
                    {scope.description}
                  </p>
                  <ul className="space-y-2.5 text-sm text-ink-body">
                    {scope.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-emerald-brand shrink-0 mt-0.5" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/booking?scope=${encodeURIComponent(scope.title)}`}
                  className="mt-8 inline-flex items-center justify-center gap-2 border border-emerald-brand text-emerald-brand hover:bg-emerald-brand hover:text-ivory py-3 px-5 text-xs uppercase tracking-[0.16em] font-semibold transition-colors"
                >
                  <span>Select {scope.title.split(' ')[0]} Scope</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 13 Capabilities from Company Profile */}
      <section className="py-20 bg-emerald-brand text-ivory">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <SectionEyebrow label="Full Production Suite" dark />
            <h2 className="font-serif text-3xl sm:text-5xl text-ivory">
              13 Integrated Execution Capabilities
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
            {THIRTEEN_CAPABILITIES.map((cap) => (
              <div
                key={cap.num}
                className="border-t border-emerald-border/70 pt-5 flex items-start gap-4"
              >
                <span className="font-serif text-2xl text-cashmere-blush shrink-0">{cap.num}</span>
                <div>
                  <h3 className="font-serif text-xl text-ivory mb-1">{cap.title}</h3>
                  <p className="text-xs sm:text-sm text-ivory/75 leading-relaxed">{cap.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
