import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, CalendarCheck, Check, ExternalLink, Film, Instagram, MapPin } from 'lucide-react';
import { getPortfolioBySlug } from '@/lib/db';
import { BRAND_CONTACT } from '@/lib/data';
import { EditorialDivider, SectionEyebrow } from '@/components/SparkleAccent';

export const dynamic = 'force-dynamic';

export default async function PortfolioDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getPortfolioBySlug(slug);

  if (!item) {
    notFound();
  }

  return (
    <div className="bg-ivory">
      {/* Top Dark Hero */}
      <section className="bg-emerald-brand text-ivory py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-cashmere-blush hover:text-ivory mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Corporate Portfolio</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-8 space-y-4">
              <SectionEyebrow label={item.category} dark />
              <h1 className="font-serif text-4xl sm:text-6xl leading-tight">
                {item.title}
              </h1>
            </div>

            <div className="lg:col-span-4 bg-emerald-deep/70 border border-emerald-border p-6 space-y-3 text-sm">
              <div>
                <span className="text-[10px] uppercase tracking-[0.22em] text-cashmere-blush block">
                  Client
                </span>
                <span className="font-semibold text-ivory">{item.client}</span>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-[0.22em] text-cashmere-blush block">
                  Venue & City
                </span>
                <span className="inline-flex items-center gap-1.5 text-ivory/90">
                  <MapPin className="w-3.5 h-3.5 text-cashmere-blush" />
                  {item.venue}, {item.city}
                </span>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-[0.22em] text-cashmere-blush block">
                  Format
                </span>
                <span className="text-ivory/90">{item.dateLabel}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-16">
          {/* Overview & Objectives */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7 space-y-6">
              <SectionEyebrow label="Event Overview" />
              <h2 className="font-serif text-3xl sm:text-4xl text-emerald-brand">
                Strategic Mandate & Execution
              </h2>
              <p className="text-base text-ink-body leading-relaxed">{item.overview}</p>

              <EditorialDivider className="my-6" />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-serif text-2xl text-emerald-brand mb-3">Objectives</h3>
                  <ul className="space-y-2.5 text-sm text-ink-body">
                    {item.objectives.map((obj) => (
                      <li key={obj} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-cashmere-bronze shrink-0 mt-0.5" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-serif text-2xl text-emerald-brand mb-3">Key Outcomes</h3>
                  <ul className="space-y-2.5 text-sm text-ink-body">
                    {item.outcomes.map((out) => (
                      <li key={out} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-emerald-brand shrink-0 mt-0.5" />
                        <span>{out}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Embedded Video / TikTok & Instagram Slot */}
            <div className="lg:col-span-5">
              <div className="bg-emerald-brand text-ivory p-7 border border-emerald-border space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] uppercase tracking-[0.22em] text-cashmere-blush font-semibold">
                    Video Highlight & Embeds
                  </span>
                  <Film className="w-4 h-4 text-cashmere-blush" />
                </div>

                <div className="relative aspect-video bg-emerald-deep border border-emerald-border overflow-hidden">
                  <img
                    src={item.coverImage}
                    alt={item.videoLabel || item.title}
                    className="w-full h-full object-cover opacity-70"
                  />
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center bg-emerald-deep/45">
                    <p className="font-serif text-xl text-ivory mb-1">
                      {item.videoLabel || 'Corporate Event Recap Reel'}
                    </p>
                    <p className="text-xs text-ivory/75">
                      Ready for TikTok / Instagram video embed URL via Admin Dashboard
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={item.instagramUrl || BRAND_CONTACT.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 border border-emerald-border hover:border-cashmere-blush py-2.5 px-3 text-xs uppercase tracking-wider text-ivory hover:text-cashmere-blush transition-colors"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                    <span>Instagram</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <a
                    href={item.tiktokUrl || BRAND_CONTACT.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 border border-emerald-border hover:border-cashmere-blush py-2.5 px-3 text-xs uppercase tracking-wider text-ivory hover:text-cashmere-blush transition-colors"
                  >
                    <Film className="w-3.5 h-3.5" />
                    <span>TikTok</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                <Link
                  href={`/booking?eventType=${encodeURIComponent(item.category)}`}
                  className="btn-glint w-full inline-flex items-center justify-center gap-2 bg-cashmere-blush text-emerald-brand hover:bg-cashmere-blushHover py-3.5 text-xs uppercase tracking-[0.18em] font-semibold transition-colors"
                >
                  <CalendarCheck className="w-4 h-4" />
                  <span>Plan a Similar Event</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Image Gallery */}
          <div>
            <SectionEyebrow label="Event Photography" />
            <h2 className="font-serif text-3xl text-emerald-brand mt-2 mb-6">Gallery</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {item.gallery.map((img, i) => (
                <div
                  key={`${img}-${i}`}
                  className="border border-cashmere-sand/60 bg-ivory-card overflow-hidden aspect-[16/10]"
                >
                  <img
                    src={img}
                    alt={`${item.title} highlight ${i + 1}`}
                    className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
