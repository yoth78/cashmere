import React from 'react';
import type { Metadata } from 'next';
import { Clock, Instagram, Linkedin, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND_CONTACT } from '@/lib/data';
import { ContactFormClient } from '@/components/ContactFormClient';
import { SectionEyebrow } from '@/components/SparkleAccent';

export const metadata: Metadata = {
  title: 'Contact Cashmere Events Addis Ababa',
  description:
    'Contact Cashmere Events in Addis Ababa, Ethiopia via WhatsApp, phone (+251 983 344 761), email, or our corporate inquiry form.',
};

export default function ContactPage() {
  const whatsappHref = `https://wa.me/${BRAND_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    'Hello Cashmere Events, we would like to discuss a corporate event.'
  )}`;

  return (
    <div className="bg-ivory">
      <section className="bg-emerald-brand text-ivory py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl space-y-4">
            <SectionEyebrow label="Let’s Work Together" dark />
            <h1 className="font-serif text-4xl sm:text-6xl leading-tight">
              Connect With Our Addis Ababa Desk
            </h1>
            <p className="text-base text-ivory/80 leading-relaxed">
              Reach Christina Mishell and the Cashmere Events corporate planning unit by WhatsApp,
              phone, email, or the inquiry form below.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Details + Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-emerald-brand text-ivory p-8 space-y-6">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-cashmere-blush font-semibold">
                  Direct Contact
                </p>
                <h2 className="font-serif text-3xl mt-1">{BRAND_CONTACT.founder}</h2>
                <p className="text-xs text-ivory/75">{BRAND_CONTACT.founderRole}</p>
              </div>

              <div className="space-y-4 text-sm">
                <a
                  href={`tel:${BRAND_CONTACT.phoneRaw}`}
                  className="flex items-center gap-3 hover:text-cashmere-blush transition-colors"
                >
                  <Phone className="w-4 h-4 text-cashmere-blush shrink-0" />
                  <span>{BRAND_CONTACT.phoneDisplay}</span>
                </a>
                <a
                  href={`mailto:${BRAND_CONTACT.email}`}
                  className="flex items-center gap-3 hover:text-cashmere-blush transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-cashmere-blush shrink-0" />
                  <span>{BRAND_CONTACT.email}</span>
                </a>
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-cashmere-blush shrink-0 mt-0.5" />
                  <span>{BRAND_CONTACT.address}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-cashmere-blush shrink-0 mt-0.5" />
                  <span className="text-ivory/85">{BRAND_CONTACT.businessHours}</span>
                </div>
              </div>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glint w-full inline-flex items-center justify-center gap-2 bg-cashmere-blush text-emerald-brand hover:bg-cashmere-blushHover py-3.5 text-xs uppercase tracking-[0.18em] font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Click-to-Chat</span>
              </a>

              <div className="pt-4 border-t border-emerald-border/60 flex items-center gap-4 text-xs">
                <a
                  href={BRAND_CONTACT.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-ivory/80 hover:text-cashmere-blush"
                >
                  <Instagram className="w-4 h-4" />
                  <span>Instagram</span>
                </a>
                <a
                  href={BRAND_CONTACT.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ivory/80 hover:text-cashmere-blush font-medium"
                >
                  TikTok
                </a>
                <a
                  href={BRAND_CONTACT.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-ivory/80 hover:text-cashmere-blush"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Google Map Embed (Addis Ababa) */}
            <div className="border border-cashmere-sand bg-ivory-card overflow-hidden h-64">
              <iframe
                title="Cashmere Events Addis Ababa Location"
                src="https://www.google.com/maps?q=Bole,+Addis+Ababa,+Ethiopia&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <ContactFormClient />
          </div>
        </div>
      </section>
    </div>
  );
}
