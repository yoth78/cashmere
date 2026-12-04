'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import { PortfolioItem } from '@/lib/data';

const CATEGORIES = [
  'All',
  'Launch Events',
  'Workshops & Trainings',
  'Corporate Briefings',
  'Conferences',
  'Institutional Events',
] as const;

export function PortfolioGridClient({ items }: { items: PortfolioItem[] }) {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filtered =
    activeCategory === 'All'
      ? items
      : items.filter((item) => item.category === activeCategory);

  return (
    <div>
      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-2.5 mb-12">
        {CATEGORIES.map((cat) => {
          const active = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 text-xs uppercase tracking-[0.16em] font-medium border transition-colors ${
                active
                  ? 'bg-emerald-brand text-ivory border-emerald-brand'
                  : 'bg-ivory-card text-ink-body border-cashmere-sand/70 hover:border-emerald-brand hover:text-emerald-brand'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Portfolio Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((item) => (
          <Link
            key={item.id}
            href={`/portfolio/${item.slug}`}
            className="group bg-ivory-card border border-cashmere-sand/60 overflow-hidden shadow-card hover:shadow-editorial transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="aspect-[16/10] overflow-hidden bg-emerald-brand relative">
                <img
                  src={item.coverImage}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 bg-emerald-brand/90 text-cashmere-blush text-[10px] uppercase tracking-[0.2em] px-3 py-1">
                  {item.category}
                </span>
              </div>

              <div className="p-7">
                <p className="text-[11px] uppercase tracking-[0.18em] text-cashmere-bronze font-semibold mb-2">
                  {item.client}
                </p>
                <h3 className="font-serif text-2xl text-emerald-brand group-hover:text-cashmere-bronze transition-colors mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-ink-body leading-relaxed line-clamp-3">
                  {item.overview}
                </p>
              </div>
            </div>

            <div className="px-7 py-4 border-t border-cashmere-sand/40 flex items-center justify-between text-xs text-ink-muted">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-cashmere-bronze" />
                <span>{item.city}</span>
              </span>
              <span className="inline-flex items-center gap-1 font-semibold uppercase tracking-wider text-emerald-brand">
                <span>View Case Study</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
