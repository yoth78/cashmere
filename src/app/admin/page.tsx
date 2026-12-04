import React from 'react';
import type { Metadata } from 'next';
import { AdminDashboardClient } from '@/components/AdminDashboardClient';
import { SectionEyebrow } from '@/components/SparkleAccent';

export const metadata: Metadata = {
  title: 'Admin Dashboard',
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <div className="bg-ivory min-h-screen">
      <section className="bg-emerald-brand text-ivory py-12 border-b border-emerald-border">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <SectionEyebrow label="Cashmere Events Operations" dark />
          <h1 className="font-serif text-3xl sm:text-5xl mt-2">
            Corporate Booking & Content Dashboard
          </h1>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <AdminDashboardClient />
        </div>
      </section>
    </div>
  );
}
