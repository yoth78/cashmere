'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';
import { BRAND_CONTACT } from '@/lib/data';

export function FloatingWhatsApp() {
  const text = encodeURIComponent(
    'Hello Cashmere Events, we would like to discuss planning a corporate/institutional event in Ethiopia.'
  );
  const href = `https://wa.me/${BRAND_CONTACT.whatsappNumber}?text=${text}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Cashmere Events on WhatsApp"
      className="fixed bottom-6 right-6 z-40 group flex items-center gap-2.5 bg-emerald-brand text-ivory border border-cashmere-blush/50 px-4 py-3 shadow-editorial hover:bg-emerald-deep transition-all duration-300"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cashmere-blush opacity-75" />
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cashmere-blush" />
      </span>
      <MessageCircle className="w-4 h-4 text-cashmere-blush" />
      <span className="text-xs font-medium tracking-[0.12em] uppercase hidden sm:inline">
        WhatsApp Us
      </span>
    </a>
  );
}
