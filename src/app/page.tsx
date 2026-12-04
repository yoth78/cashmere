import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  Briefcase,
  Check,
  Compass,
  MessageCircle,
  Mic2,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  BRAND_CONTACT,
  CLIENT_LOGOS,
  CORE_SERVICES,
  CORPORATE_FAQS,
  CORPORATE_PACKAGES,
} from '@/lib/data';
import { getSiteStats, getSocialLinks, listPortfolioItems } from '@/lib/db';
import { HomeHeroClient } from '@/components/HomeHeroClient';
import { EditorialDivider, SectionEyebrow, SparkleGlint } from '@/components/SparkleAccent';
import { SocialEmbedSection } from '@/components/SocialEmbedSection';
import { TestimonialsCarousel } from '@/components/TestimonialsCarousel';
import { FaqAccordion } from '@/components/FaqAccordion';

export const dynamic = 'force-dynamic';

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  Sparkles: <Sparkles className="w-5 h-5" />,
  Award: <Award className="w-5 h-5" />,
  Compass: <Compass className="w-5 h-5" />,
  Briefcase: <Briefcase className="w-5 h-5" />,
  Mic2: <Mic2 className="w-5 h-5" />,
  Users: <Users className="w-5 h-5" />,
};

export default function HomePage() {
  const stats = getSiteStats();
  const socialLinks = getSocialLinks();
  const portfolioItems = listPortfolioItems().slice(0, 4);
  const faqPreview = CORPORATE_FAQS.slice(0, 5);

  const whatsappHref = `https://wa.me/${BRAND_CONTACT.whatsappNumber}?text=${encodeURIComponent(
    'Hello Cashmere Events, let us plan our next corporate event in Ethiopia.'
  )}`;

  const processSteps = [
    {
      num: '01',
      title: 'Discovery',
      desc: 'We align on corporate objectives, stakeholder protocol, audience profile, and ETB budget parameters.',
    },
    {
      num: '02',
      title: 'Planning',
      desc: 'Structured timelines, venue contracting, vendor procurement, and risk contingencies built into one master run-of-show.',
    },
    {
      num: '03',
      title: 'Design',
      desc: 'Measured spatial branding, staging, lighting, ceremonial moments, and collateral aligned to your brand guidelines.',
    },
    {
      num: '04',
      title: 'Execution',
      desc: 'On-site command, multilingual MCs, live switching, breakdown, and post-event evaluation reporting.',
    },
  ];

  return (
    <div>
      {/* 1. HERO SECTION */}
      <HomeHeroClient />

      {/* 2. TRUST INDICATORS / QUICK STATS */}
      <section className="bg-ivory border-b border-cashmere-sand/50">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { label: 'Years of Experience', value: stats.yearsExperience },
              { label: 'Corporate Events Delivered', value: stats.eventsDelivered },
              { label: 'Client Satisfaction', value: stats.clientSatisfaction },
              { label: 'Institutional & Brand Partners', value: stats.institutionalPartners },
            ].map((stat) => (
              <div key={stat.label} className="border-l border-cashmere-sand pl-5">
                <p className="font-serif text-4xl sm:text-5xl text-emerald-brand font-medium">
                  {stat.value}
                </p>
                <p className="text-xs uppercase tracking-[0.18em] text-ink-muted mt-2">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* Selected Institutional Client Logos Strip */}
          <div className="mt-10 pt-8 border-t border-cashmere-sand/40">
            <p className="text-[11px] uppercase tracking-[0.24em] text-cashmere-bronze text-center mb-6">
              Trusted by Global Enterprises, Diplomatic Missions & Ethiopian Institutions
            </p>
            <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-8 gap-3 items-center">
              {CLIENT_LOGOS.slice(0, 8).map((client) => (
                <div
                  key={client.name}
                  className="bg-ivory-card border border-cashmere-sand/40 p-2.5 flex items-center justify-center h-16"
                >
                  <img
                    src={client.image}
                    alt={client.name}
                    className="max-h-10 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. SERVICES PREVIEW (CORPORATE ONLY) */}
      <section className="py-20 sm:py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl space-y-3">
              <SectionEyebrow label="Corporate Services Only" />
              <h2 className="font-serif text-3xl sm:text-5xl text-emerald-brand leading-tight">
                Structured Event Capabilities for High-Stakes Organizations
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-emerald-brand hover:text-cashmere-bronze transition-colors border-b border-emerald-brand pb-1 self-start md:self-auto"
            >
              <span>Explore Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORE_SERVICES.map((service) => (
              <div
                key={service.id}
                className="group bg-ivory-card border border-cashmere-sand/60 p-8 shadow-card hover:shadow-editorial hover:border-emerald-brand/50 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-11 h-11 flex items-center justify-center bg-ivory text-emerald-brand border border-cashmere-sand group-hover:bg-emerald-brand group-hover:text-cashmere-blush transition-colors duration-300">
                      {SERVICE_ICONS[service.iconName] || <Sparkles className="w-5 h-5" />}
                    </div>
                    <SparkleGlint tone="bronze" className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <h3 className="font-serif text-2xl text-emerald-brand mb-3">
                    {service.title}
                  </h3>
                  <p className="text-sm text-ink-body leading-relaxed mb-5">
                    {service.shortDesc}
                  </p>
                </div>

                <div className="pt-4 border-t border-cashmere-sand/40 flex items-center justify-between text-xs">
                  <span className="text-cashmere-bronze font-medium">{service.defaultPriceRange}</span>
                  <Link
                    href={`/booking?eventType=${encodeURIComponent(service.title)}`}
                    className="text-emerald-brand font-semibold uppercase tracking-wider hover:text-cashmere-bronze inline-flex items-center gap-1"
                  >
                    <span>Inquire</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FEATURED EVENTS / PORTFOLIO HIGHLIGHTS */}
      <section className="py-20 sm:py-24 bg-ivory-soft border-y border-cashmere-sand/50">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl space-y-3">
              <SectionEyebrow label="Selected Corporate Work" />
              <h2 className="font-serif text-3xl sm:text-5xl text-emerald-brand leading-tight">
                Proven Delivery Across Launches, Briefings & Institutional Milestones
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 bg-emerald-brand text-ivory hover:bg-emerald-deep px-6 py-3.5 text-xs uppercase tracking-[0.18em] font-semibold transition-colors self-start md:self-auto"
            >
              <span>View Full Portfolio</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-14">
            {portfolioItems.map((item, idx) => (
              <Link
                key={item.id}
                href={`/portfolio/${item.slug}`}
                className={`group bg-ivory-card border border-cashmere-sand/60 overflow-hidden shadow-card hover:shadow-editorial transition-all duration-300 ${
                  idx === 0 ? 'md:col-span-2 grid grid-cols-1 lg:grid-cols-12' : 'flex flex-col'
                }`}
              >
                <div
                  className={`overflow-hidden bg-emerald-brand ${
                    idx === 0 ? 'lg:col-span-7 aspect-[16/10] lg:aspect-auto' : 'aspect-[16/10]'
                  }`}
                >
                  <img
                    src={item.coverImage}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <div
                  className={`p-7 sm:p-9 flex flex-col justify-between ${
                    idx === 0 ? 'lg:col-span-5' : 'flex-1'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.2em] text-cashmere-bronze font-semibold mb-3">
                      <span>{item.category}</span>
                      <span>{item.city}</span>
                    </div>
                    <h3 className="font-serif text-2xl sm:text-3xl text-emerald-brand group-hover:text-cashmere-bronze transition-colors mb-3">
                      {item.title}
                    </h3>
                    <p className="text-sm text-ink-body leading-relaxed line-clamp-3">
                      {item.overview}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-cashmere-sand/40 flex items-center justify-between text-xs">
                    <span className="text-ink-muted">Client: <strong className="text-emerald-brand">{item.client}</strong></span>
                    <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-wider text-emerald-brand">
                      <span>Case Study</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Pull-ready Instagram & TikTok section */}
          <SocialEmbedSection
            instagramPostUrl={socialLinks.featuredInstagramPostUrl}
            tiktokPostUrl={socialLinks.featuredTikTokPostUrl}
          />
        </div>
      </section>

      {/* 5. TESTIMONIALS CAROUSEL */}
      <section className="py-20 sm:py-24 bg-ivory">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
            <SectionEyebrow label="Client Perspectives" centered />
            <h2 className="font-serif text-3xl sm:text-5xl text-emerald-brand">
              What Institutional & Corporate Leaders Say
            </h2>
          </div>
          <TestimonialsCarousel />
        </div>
      </section>

      {/* 6. PACKAGES PREVIEW */}
      <section className="py-20 sm:py-24 bg-ivory-soft border-t border-cashmere-sand/50">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl space-y-3">
              <SectionEyebrow label="Structured Corporate Tiers" />
              <h2 className="font-serif text-3xl sm:text-5xl text-emerald-brand">
                Transparent Packages Built in ETB
              </h2>
            </div>
            <Link
              href="/packages"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-emerald-brand hover:text-cashmere-bronze border-b border-emerald-brand pb-1 self-start md:self-auto"
            >
              <span>View Packages & ETB Estimator</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORPORATE_PACKAGES.map((pkg) => (
              <div
                key={pkg.id}
                className={`p-7 border flex flex-col justify-between transition-all duration-300 ${
                  pkg.featured
                    ? 'bg-emerald-brand text-ivory border-emerald-brand shadow-editorial'
                    : 'bg-ivory-card text-emerald-brand border-cashmere-sand/70 shadow-card'
                }`}
              >
                <div>
                  <p
                    className={`text-[11px] uppercase tracking-[0.24em] font-semibold mb-2 ${
                      pkg.featured ? 'text-cashmere-blush' : 'text-cashmere-bronze'
                    }`}
                  >
                    {pkg.tier} · {pkg.guestCapacity}
                  </p>
                  <h3 className="font-serif text-2xl mb-2">{pkg.name}</h3>
                  <p
                    className={`text-sm font-semibold mb-4 ${
                      pkg.featured ? 'text-cashmere-blush' : 'text-emerald-brand'
                    }`}
                  >
                    {pkg.priceRangeLabel}
                  </p>
                  <EditorialDivider dark={pkg.featured} className="my-4" />
                  <ul className="space-y-2.5 text-xs leading-relaxed">
                    {pkg.deliverables.slice(0, 4).map((d) => (
                      <li key={d} className="flex items-start gap-2">
                        <Check
                          className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                            pkg.featured ? 'text-cashmere-blush' : 'text-cashmere-bronze'
                          }`}
                        />
                        <span className={pkg.featured ? 'text-ivory/85' : 'text-ink-body'}>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={`/packages`}
                  className={`mt-7 w-full text-center py-3 text-xs uppercase tracking-[0.16em] font-semibold transition-colors ${
                    pkg.featured
                      ? 'bg-cashmere-blush text-emerald-brand hover:bg-cashmere-blushHover'
                      : 'border border-emerald-brand text-emerald-brand hover:bg-emerald-brand hover:text-ivory'
                  }`}
                >
                  Customize & Estimate
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. OUR PROCESS */}
      <section className="py-20 sm:py-24 bg-emerald-brand text-ivory">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl space-y-3 mb-14">
            <SectionEyebrow label="Our Process" dark />
            <h2 className="font-serif text-3xl sm:text-5xl text-ivory">
              Strategy-Driven Execution from Brief to Post-Event Report
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step) => (
              <div
                key={step.num}
                className="border border-emerald-border/70 bg-emerald-deep/40 p-7 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-3xl text-cashmere-blush">{step.num}</span>
                  <SparkleGlint tone="blush" className="w-3 h-3" />
                </div>
                <h3 className="font-serif text-2xl text-ivory">{step.title}</h3>
                <p className="text-sm text-ivory/78 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ PREVIEW */}
      <section className="py-20 sm:py-24 bg-ivory">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <div className="text-center space-y-3 mb-12">
            <SectionEyebrow label="Corporate FAQ" centered />
            <h2 className="font-serif text-3xl sm:text-5xl text-emerald-brand">
              Common Questions from Procurement & Comms Teams
            </h2>
          </div>

          <FaqAccordion items={faqPreview} />

          <div className="text-center mt-10">
            <Link
              href="/faq"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] font-semibold text-emerald-brand hover:text-cashmere-bronze border-b border-emerald-brand pb-1"
            >
              <span>Read All Corporate FAQs</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 9. FINAL CTA */}
      <section className="py-20 sm:py-24 bg-ivory-soft border-t border-cashmere-sand/60">
        <div className="max-w-5xl mx-auto px-5 sm:px-8">
          <div className="bg-emerald-brand text-ivory p-10 sm:p-16 text-center space-y-6 relative overflow-hidden shadow-editorial">
            <div className="absolute top-6 left-8 opacity-40">
              <SparkleGlint tone="blush" className="w-4 h-4" animate />
            </div>
            <div className="absolute bottom-6 right-8 opacity-40">
              <SparkleGlint tone="blush" className="w-4 h-4" animate />
            </div>

            <SectionEyebrow label="Partner With Us" dark centered />
            <h2 className="font-serif text-3xl sm:text-5xl text-ivory max-w-2xl mx-auto leading-tight">
              Let’s Plan Your Next Corporate Event
            </h2>
            <p className="text-sm sm:text-base text-ivory/80 max-w-xl mx-auto leading-relaxed">
              Speak directly with our Addis Ababa planning team via WhatsApp for rapid
              availability checks, or complete our structured corporate booking brief.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glint inline-flex items-center gap-2.5 bg-cashmere-blush text-emerald-brand hover:bg-cashmere-blushHover px-7 py-4 text-xs uppercase tracking-[0.18em] font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp First ({BRAND_CONTACT.phoneDisplay})</span>
              </a>

              <Link
                href="/booking"
                className="inline-flex items-center gap-2.5 border border-cashmere-blush/60 text-ivory hover:border-cashmere-blush hover:text-cashmere-blush px-7 py-4 text-xs uppercase tracking-[0.18em] font-semibold transition-colors"
              >
                <span>Open Multi-Step Booking</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
