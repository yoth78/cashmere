import React from 'react';
import Link from 'next/link';
import { Phone, Mail, MapPin, Instagram, Linkedin, MessageCircle, ShieldCheck } from 'lucide-react';
import { BRAND_CONTACT } from '@/lib/data';
import { EditorialDivider } from './SparkleAccent';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-emerald-brand text-ivory border-t border-emerald-border/50">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block">
              <img
                src="/images/brand/cashmere-logo-light.png"
                alt="Cashmere Events"
                className="h-14 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-ivory/80 leading-relaxed max-w-sm">
              Addis Ababa’s strategy-led corporate event planning and production house—partnering
              exclusively with companies, NGOs, diplomatic missions, and institutions across Ethiopia.
            </p>
            <p className="text-xs uppercase tracking-[0.2em] text-cashmere-blush">
              Corporate · Institutional · Organizational Only
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-sans text-xs uppercase tracking-[0.22em] text-cashmere-blush font-semibold">
              Explore
            </h4>
            <ul className="space-y-2.5 text-sm text-ivory/80">
              <li><Link href="/services" className="hover:text-cashmere-blush transition-colors">Services</Link></li>
              <li><Link href="/portfolio" className="hover:text-cashmere-blush transition-colors">Portfolio</Link></li>
              <li><Link href="/packages" className="hover:text-cashmere-blush transition-colors">Packages & ETB Estimator</Link></li>
              <li><Link href="/about" className="hover:text-cashmere-blush transition-colors">About Us</Link></li>
              <li><Link href="/faq" className="hover:text-cashmere-blush transition-colors">Corporate FAQ</Link></li>
              <li><Link href="/booking" className="hover:text-cashmere-blush transition-colors">Book Consultation</Link></li>
            </ul>
          </div>

          {/* Core Services */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-sans text-xs uppercase tracking-[0.22em] text-cashmere-blush font-semibold">
              Corporate Solutions
            </h4>
            <ul className="space-y-2.5 text-sm text-ivory/80">
              <li><Link href="/services#launch-events" className="hover:text-cashmere-blush transition-colors">Product & Brand Launches</Link></li>
              <li><Link href="/services#opening-ceremonies" className="hover:text-cashmere-blush transition-colors">Opening Ceremonies</Link></li>
              <li><Link href="/services#corporate-workshops" className="hover:text-cashmere-blush transition-colors">Corporate Workshops</Link></li>
              <li><Link href="/services#trainings-meetings" className="hover:text-cashmere-blush transition-colors">Trainings & Board Meetings</Link></li>
              <li><Link href="/services#conferences-briefings" className="hover:text-cashmere-blush transition-colors">Conferences & Briefings</Link></li>
              <li><Link href="/services#team-building" className="hover:text-cashmere-blush transition-colors">Team Building Retreats</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-sans text-xs uppercase tracking-[0.22em] text-cashmere-blush font-semibold">
              Addis Ababa Office
            </h4>
            <ul className="space-y-3 text-sm text-ivory/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-cashmere-blush shrink-0 mt-0.5" />
                <span>{BRAND_CONTACT.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-cashmere-blush shrink-0" />
                <a href={`tel:${BRAND_CONTACT.phoneRaw}`} className="hover:text-cashmere-blush transition-colors">
                  {BRAND_CONTACT.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-cashmere-blush shrink-0" />
                <a href={`mailto:${BRAND_CONTACT.email}`} className="hover:text-cashmere-blush transition-colors break-all">
                  {BRAND_CONTACT.email}
                </a>
              </li>
            </ul>

            <div className="pt-2 flex items-center gap-3">
              <a
                href={`https://wa.me/${BRAND_CONTACT.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Cashmere Events"
                className="p-2 border border-emerald-border hover:border-cashmere-blush text-ivory hover:text-cashmere-blush transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={BRAND_CONTACT.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="p-2 border border-emerald-border hover:border-cashmere-blush text-ivory hover:text-cashmere-blush transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={BRAND_CONTACT.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="p-2 border border-emerald-border hover:border-cashmere-blush text-ivory hover:text-cashmere-blush transition-colors text-xs font-semibold px-2.5"
              >
                TikTok
              </a>
              <a
                href={BRAND_CONTACT.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2 border border-emerald-border hover:border-cashmere-blush text-ivory hover:text-cashmere-blush transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <EditorialDivider dark />

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory/65">
          <p>© {year} Cashmere Events Ethiopia. Unforgettable Experiences.</p>
          <div className="flex items-center gap-6">
            <span>Corporate Event Planner Addis Ababa</span>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 hover:text-cashmere-blush transition-colors"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Admin Portal</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
