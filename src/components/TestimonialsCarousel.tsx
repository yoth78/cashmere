'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '@/lib/data';
import { SparkleGlint } from './SparkleAccent';

export function TestimonialsCarousel() {
  const [index, setIndex] = useState(0);
  const current = TESTIMONIALS[index];

  const prev = () => setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setIndex((i) => (i + 1) % TESTIMONIALS.length);

  return (
    <div className="bg-emerald-brand text-ivory p-8 sm:p-14 border border-emerald-border/60 relative overflow-hidden">
      <div className="absolute top-6 right-8 opacity-30">
        <SparkleGlint tone="blush" className="w-6 h-6" animate />
      </div>

      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between gap-4 mb-8">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-cashmere-blush">
            <Quote className="w-4 h-4" />
            <span>{current.eventType}</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous testimonial"
              className="p-2 border border-emerald-border hover:border-cashmere-blush text-ivory hover:text-cashmere-blush transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next testimonial"
              className="p-2 border border-emerald-border hover:border-cashmere-blush text-ivory hover:text-cashmere-blush transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <blockquote className="font-serif text-2xl sm:text-3xl leading-relaxed text-ivory/95 mb-8">
          “{current.quote}”
        </blockquote>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-emerald-border/50">
          <div>
            <p className="font-semibold text-cashmere-blush tracking-wide">{current.author}</p>
            <p className="text-xs text-ivory/75 mt-0.5">
              {current.role} · {current.organization}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {TESTIMONIALS.map((item, i) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`View testimonial ${i + 1}`}
                className={`h-1.5 transition-all duration-300 ${
                  i === index ? 'w-8 bg-cashmere-blush' : 'w-2 bg-emerald-border hover:bg-ivory/50'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
