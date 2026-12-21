import React from 'react';
import { CLIENT_LOGOS } from '@/lib/data';

export function ClientLogoMarquee() {
  return (
    <div className="relative overflow-hidden marquee-group py-1" dir="ltr">
      {/* Subtle left & right editorial fade edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-20 z-10 bg-gradient-to-r from-ivory to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-20 z-10 bg-gradient-to-l from-ivory to-transparent"
      />

      <div className="marquee-track items-center gap-4">
        {[0, 1].map((copyIdx) => (
          <div
            key={copyIdx}
            aria-hidden={copyIdx === 1}
            className="flex items-center gap-4 shrink-0 pr-4"
          >
            {CLIENT_LOGOS.map((client) => (
              <div
                key={`${copyIdx}-${client.name}`}
                className="w-44 sm:w-56 h-24 sm:h-28 bg-ivory-card border border-cashmere-sand/50 hover:border-emerald-brand/50 shadow-sm hover:shadow-card px-5 py-4 flex items-center justify-center shrink-0 transition-all duration-300 hover:-translate-y-0.5"
              >
                <img
                  src={client.image}
                  alt={copyIdx === 0 ? client.name : ''}
                  className="h-14 sm:h-16 w-full object-contain"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
