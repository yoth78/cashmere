import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { CalendarCheck } from 'lucide-react';
import { BRAND_CONTACT, CORPORATE_FAQS } from '@/lib/data';
import { FaqAccordion } from '@/components/FaqAccordion';
import { SectionEyebrow } from '@/components/SparkleAccent';

export const metadata: Metadata = {
  title: 'Corporate Event Planning FAQ',
  description:
    'Frequently asked questions about corporate event pricing in ETB, planning timelines, payment terms, rescheduling, and scope changes with Cashmere Events Ethiopia.',
};

export default function FaqPage() {

  return (
    <div className="bg-ivory">
      <section className="bg-emerald-brand text-ivory py-20 sm:py-24">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <SectionEyebrow label="Corporate Governance & Clarity" dark />
          <h1 className="font-serif text-4xl sm:text-6xl mt-3">
            Frequently Asked Questions
          </h1>
          <p className="text-base text-ivory/80 mt-4 leading-relaxed">
            Clear answers on corporate scope, ETB budgeting, procurement timelines, payment
            milestones, and contingency policies.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <FaqAccordion items={CORPORATE_FAQS} />

          <div className="mt-14 bg-ivory-soft border border-cashmere-sand p-8 sm:p-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl text-emerald-brand">
                Need a custom procurement or technical clarification?
              </h2>
              <p className="text-sm text-ink-body mt-1">
                Reach our Addis Ababa desk by submitting a consultation brief.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/booking"
                className="inline-flex items-center gap-2 bg-emerald-brand text-ivory hover:bg-emerald-deep px-5 py-3 text-xs uppercase tracking-[0.16em] font-semibold transition-colors"
              >
                <CalendarCheck className="w-4 h-4 text-cashmere-blush" />
                <span>Book Consultation</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
