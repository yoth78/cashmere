import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { BookingWizardClient } from '@/components/BookingWizardClient';
import { SectionEyebrow } from '@/components/SparkleAccent';

export const metadata: Metadata = {
  title: 'Book a Corporate Event Consultation',
  description:
    'Multi-step corporate event booking system for launches, workshops, conferences, and institutional events in Addis Ababa and across Ethiopia.',
};

export default function BookingPage() {
  return (
    <div className="bg-ivory">
      <section className="bg-emerald-brand text-ivory py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <SectionEyebrow label="Corporate Booking System" dark />
          <h1 className="font-serif text-4xl sm:text-5xl mt-3">
            Schedule Your Corporate Event Consultation
          </h1>
          <p className="text-sm sm:text-base text-ivory/80 mt-3 max-w-2xl">
            Complete the five-step brief below to reserve consultation priority and receive a
            structured ETB proposal tailored to your organization.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <Suspense fallback={<div className="p-10 bg-ivory-card border border-cashmere-sand">Loading booking form...</div>}>
            <BookingWizardClient />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
