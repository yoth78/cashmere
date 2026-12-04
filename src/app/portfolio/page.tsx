import React from 'react';
import type { Metadata } from 'next';
import { listPortfolioItems, getSocialLinks } from '@/lib/db';
import { SectionEyebrow } from '@/components/SparkleAccent';
import { PortfolioGridClient } from '@/components/PortfolioGridClient';
import { SocialEmbedSection } from '@/components/SocialEmbedSection';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Corporate Events Portfolio',
  description:
    'Selected corporate launches, executive briefings, workshops, and institutional conferences delivered in Addis Ababa and across Ethiopia.',
};

export default function PortfolioPage() {
  const items = listPortfolioItems();
  const socialLinks = getSocialLinks();

  return (
    <div className="bg-ivory">
      <section className="bg-emerald-brand text-ivory py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl space-y-4">
            <SectionEyebrow label="Corporate & Institutional Portfolio" dark />
            <h1 className="font-serif text-4xl sm:text-6xl leading-tight">
              Case Studies in Executive & Institutional Delivery
            </h1>
            <p className="text-base sm:text-lg text-ivory/80 leading-relaxed">
              Every project below reflects corporate, diplomatic, NGO, or commercial brand mandates
              across Ethiopia.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <PortfolioGridClient items={items} />
        </div>
      </section>

      <section className="py-16 bg-ivory-soft border-t border-cashmere-sand/50">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl space-y-2 mb-10">
            <SectionEyebrow label="Video & Social Highlights" />
            <h2 className="font-serif text-3xl sm:text-4xl text-emerald-brand">
              Instagram Reels & TikTok Event Recaps
            </h2>
          </div>
          <SocialEmbedSection
            instagramPostUrl={socialLinks.featuredInstagramPostUrl}
            tiktokPostUrl={socialLinks.featuredTikTokPostUrl}
          />
        </div>
      </section>
    </div>
  );
}
