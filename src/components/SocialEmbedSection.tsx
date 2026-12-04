import React from 'react';
import Link from 'next/link';
import { ExternalLink, Film, Instagram } from 'lucide-react';
import { BRAND_CONTACT } from '@/lib/data';

export function SocialEmbedSection({
  instagramPostUrl,
  tiktokPostUrl,
}: {
  instagramPostUrl?: string;
  tiktokPostUrl?: string;
}) {
  const igHref = instagramPostUrl || BRAND_CONTACT.instagram;
  const ttHref = tiktokPostUrl || BRAND_CONTACT.tiktok;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Instagram Pull-Ready Card */}
      <div className="bg-ivory-card border border-cashmere-sand/60 p-6 sm:p-8 shadow-card flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-5">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-cashmere-bronze font-semibold">
              <Instagram className="w-4 h-4" />
              <span>Instagram Reels & Event Feed</span>
            </div>
            <span className="text-[11px] text-ink-muted bg-ivory px-2.5 py-1 border border-cashmere-sand/50">
              Embed-Ready Slot
            </span>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-5">
            <img
              src="/images/brand/events/jetour-vehicle-unveil.jpg"
              alt="Jetour corporate reveal reel"
              className="aspect-[4/5] w-full object-cover"
            />
            <img
              src="/images/brand/events/usaid-launch-1.jpg"
              alt="USAID launch reel"
              className="aspect-[4/5] w-full object-cover"
            />
            <img
              src="/images/brand/events/private-center-launch.jpg"
              alt="Opening ceremony reel"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>

          <p className="text-sm text-ink-body leading-relaxed">
            {instagramPostUrl
              ? 'Linked live Instagram highlight ready for viewers. Update or swap URLs anytime in the Admin Media Manager.'
              : 'Paste any Instagram post or reel permalink in the Admin Dashboard to feature live embedded corporate event reels here.'}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-cashmere-sand/40 flex items-center justify-between">
          <a
            href={igHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-emerald-brand hover:text-cashmere-bronze transition-colors"
          >
            <span>{instagramPostUrl ? 'Watch Featured Reel' : 'Open Instagram Profile'}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <Link href="/admin" className="text-[11px] text-ink-muted hover:text-emerald-brand underline">
            Paste Link in Admin
          </Link>
        </div>
      </div>

      {/* TikTok Pull-Ready Card */}
      <div className="bg-emerald-brand text-ivory border border-emerald-border/60 p-6 sm:p-8 shadow-card flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-5">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-cashmere-blush font-semibold">
              <Film className="w-4 h-4" />
              <span>TikTok Behind-the-Scenes & Recaps</span>
            </div>
            <span className="text-[11px] text-cashmere-blush bg-emerald-deep px-2.5 py-1 border border-emerald-border">
              Embed-Ready Slot
            </span>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-5">
            <img
              src="/images/brand/events/jetour-x70-setup.jpg"
              alt="Event spatial setup"
              className="aspect-[4/5] w-full object-cover"
            />
            <img
              src="/images/brand/events/shape2-koica-1.jpg"
              alt="KOICA conference"
              className="aspect-[4/5] w-full object-cover"
            />
            <img
              src="/images/brand/events/hulu-beteina-launch-1.jpg"
              alt="Ceremonial launch reveal"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>

          <p className="text-sm text-ivory/80 leading-relaxed">
            {tiktokPostUrl
              ? 'Featured TikTok production recap linked. Replace or add new video links anytime via Admin Dashboard.'
              : 'Paste any TikTok video URL in the Admin Media Manager to showcase event setup timelapses, executive soundbites, and launch recaps.'}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-emerald-border/50 flex items-center justify-between">
          <a
            href={ttHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] font-semibold text-cashmere-blush hover:text-ivory transition-colors"
          >
            <span>{tiktokPostUrl ? 'Watch Featured TikTok' : 'Open TikTok Channel'}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <Link href="/admin" className="text-[11px] text-ivory/70 hover:text-cashmere-blush underline">
            Manage Videos
          </Link>
        </div>
      </div>
    </div>
  );
}
