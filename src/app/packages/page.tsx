import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { CalendarCheck, Check } from 'lucide-react';
import { CORPORATE_PACKAGES } from '@/lib/data';
import { EditorialDivider, SectionEyebrow } from '@/components/SparkleAccent';
import { PackageEstimatorClient } from '@/components/PackageEstimatorClient';

export const metadata: Metadata = {
  title: 'Corporate Event Packages',
  description:
    'Structured corporate event packages in Ethiopia for launches, conferences, workshops, and briefings, with a package builder to share your exact scope.',
};

export default function PackagesPage() {
  return (
    <div className="bg-ivory">
      <section className="bg-emerald-brand text-ivory py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl space-y-4">
            <SectionEyebrow label="Corporate Packages" dark />
            <h1 className="font-serif text-4xl sm:text-6xl leading-tight">
              Structured Event Packages for Your Organization
            </h1>
            <p className="text-base sm:text-lg text-ivory/80 leading-relaxed">
              Start from a proven package or build your exact scope below, and our team will
              prepare a tailored proposal after your consultation.
            </p>
          </div>
        </div>
      </section>

      {/* 4 Corporate Tiers */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            {CORPORATE_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className={`p-8 sm:p-10 border flex flex-col justify-between ${
                  pkg.featured
                    ? 'bg-emerald-brand text-ivory border-emerald-brand shadow-editorial'
                    : 'bg-ivory-card text-emerald-brand border-cashmere-sand/70 shadow-card'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-2">
                    <span
                      className={`text-[11px] uppercase tracking-[0.24em] font-semibold ${
                        pkg.featured ? 'text-cashmere-blush' : 'text-cashmere-bronze'
                      }`}
                    >
                      {pkg.tier} · {pkg.guestCapacity}
                    </span>
                    {pkg.featured && (
                      <span className="bg-cashmere-blush text-emerald-brand text-[10px] uppercase tracking-[0.18em] px-2.5 py-1 font-semibold">
                        Most Requested
                      </span>
                    )}
                  </div>

                  <h2 className="font-serif text-3xl sm:text-4xl mb-2">{pkg.name}</h2>
                  <p
                    className={`text-sm ${
                      pkg.featured ? 'text-ivory/80' : 'text-ink-body'
                    }`}
                  >
                    {pkg.tagline}
                  </p>

                  <EditorialDivider dark={pkg.featured} className="my-6" />

                  <p
                    className={`text-xs mb-4 ${
                      pkg.featured ? 'text-ivory/75' : 'text-ink-muted'
                    }`}
                  >
                    <strong>Ideal For:</strong> {pkg.idealFor}
                  </p>

                  <ul className="space-y-2.5 text-sm">
                    {pkg.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2.5">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            pkg.featured ? 'text-cashmere-blush' : 'text-cashmere-bronze'
                          }`}
                        />
                        <span className={pkg.featured ? 'text-ivory/90' : 'text-ink-body'}>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/booking?package=${encodeURIComponent(pkg.name)}`}
                  className={`mt-8 inline-flex items-center justify-center gap-2 py-3.5 px-6 text-xs uppercase tracking-[0.18em] font-semibold transition-colors ${
                    pkg.featured
                      ? 'bg-cashmere-blush text-emerald-brand hover:bg-cashmere-blushHover'
                      : 'bg-emerald-brand text-ivory hover:bg-emerald-deep'
                  }`}
                >
                  <CalendarCheck className="w-4 h-4" />
                  <span>Book {pkg.name}</span>
                </Link>
              </div>
            ))}
          </div>

          {/* Interactive Estimator */}
          <PackageEstimatorClient />
        </div>
      </section>
    </div>
  );
}
