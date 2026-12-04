'use client';

import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { FaqItem } from '@/lib/data';

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id || null);

  return (
    <div className="divide-y divide-cashmere-sand/60 border-y border-cashmere-sand/60">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="py-5">
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className="w-full flex items-start justify-between gap-6 text-left group"
            >
              <div>
                <span className="block text-[10px] uppercase tracking-[0.22em] text-cashmere-bronze font-semibold mb-1">
                  {item.category}
                </span>
                <span className="font-serif text-xl sm:text-2xl text-emerald-brand group-hover:text-cashmere-bronze transition-colors">
                  {item.question}
                </span>
              </div>
              <span className="mt-2 p-1.5 border border-cashmere-sand text-emerald-brand shrink-0 group-hover:bg-emerald-brand group-hover:text-ivory transition-colors">
                {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
              </span>
            </button>
            {isOpen && (
              <div className="mt-3 pr-10 text-sm sm:text-base text-ink-body leading-relaxed">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
