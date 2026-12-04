import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { CalendarCheck, Check } from 'lucide-react';
import { BRAND_AMBASSADORS, CLIENT_LOGOS, PARTNER_LOGOS } from '@/lib/data';
import { EditorialDivider, SectionEyebrow } from '@/components/SparkleAccent';

export const metadata: Metadata = {
  title: 'About Cashmere Events & Founder Christina Mishell',
  description:
    'Meet Christina Mishell and the Cashmere Events corporate planning leadership team in Addis Ababa, Ethiopia.',
};

export default function AboutPage() {
  const approachPillars = [
    {
      num: '01',
      title: 'Strategy Led Planning',
      desc: 'Every event begins with a clear understanding of organizational objectives, stakeholder audience, and measurable outcomes.',
    },
    {
      num: '02',
      title: 'Structured Execution',
      desc: 'We apply disciplined operational systems, master run-of-show timelines, and vetted vendor management to ensure seamless delivery.',
    },
    {
      num: '03',
      title: 'Brand Integrity',
      desc: 'All touchpoints—from spatial design and staging to MC scripting and digital promotion—are aligned with your brand identity.',
    },
    {
      num: '04',
      title: 'Measured Experience Design',
      desc: 'We focus on creating calm, executive, engaging corporate environments without unnecessary excess.',
    },
  ];

  const leadershipRoles = [
    {
      role: 'Executive Production & Client Strategy',
      desc: 'Leads institutional partnerships, diplomatic protocol alignment, and end-to-end corporate program architecture.',
    },
    {
      role: 'Operations & Logistics Command',
      desc: 'Oversees venue contracting, vendor procurement, technical AV rehearsals, and on-site stage direction.',
    },
    {
      role: 'Brand Experience & Media Unit',
      desc: 'Directs spatial styling, ceremonial reveals, multilingual MCs, photography/video, and ambassador amplification.',
    },
  ];

  return (
    <div className="bg-ivory">
      {/* Header */}
      <section className="bg-emerald-brand text-ivory py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl space-y-4">
            <SectionEyebrow label="About Cashmere Events" dark />
            <h1 className="font-serif text-4xl sm:text-6xl leading-tight">
              Corporate Precision, Editorial Craft, Unforgettable Experiences
            </h1>
            <p className="text-base sm:text-lg text-ivory/80 leading-relaxed">
              Cashmere Events is an Addis Ababa-based corporate event planning and management
              company dedicated exclusively to businesses, NGOs, embassies, and institutions across Ethiopia.
            </p>
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="border border-cashmere-sand bg-ivory-card p-3 shadow-editorial">
              <img
                src="/images/brand/events/strategy-workshop-session.jpg"
                alt="Cashmere Events corporate workshop facilitation in Addis Ababa"
                className="w-full aspect-[3/4] object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-3">
              <SectionEyebrow label="How We Work" />
              <h2 className="font-serif text-3xl sm:text-5xl text-emerald-brand">Our Approach</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
              {approachPillars.map((pillar) => (
                <div key={pillar.num} className="border-t border-cashmere-sand pt-5 space-y-2">
                  <span className="text-xs uppercase tracking-[0.22em] text-cashmere-bronze font-semibold">
                    {pillar.num}
                  </span>
                  <h3 className="font-serif text-2xl text-emerald-brand">{pillar.title}</h3>
                  <p className="text-sm text-ink-body leading-relaxed">{pillar.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Founder Spotlight: Christina Mishell */}
      <section className="py-20 bg-ivory-soft border-y border-cashmere-sand/60">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 lg:order-2">
            <div className="border border-cashmere-sand bg-ivory-card p-3 shadow-editorial">
              <img
                src="/images/brand/team/christina-mishell.jpg"
                alt="Christina Mishell, Founder & Executive Manager of Cashmere Events"
                className="w-full aspect-[3/4] object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-7 lg:order-1 space-y-5">
            <SectionEyebrow label="Founder Spotlight · Executive Manager" />
            <h2 className="font-serif text-4xl sm:text-5xl text-emerald-brand">
              Christina Mishell
            </h2>
            <EditorialDivider className="max-w-xs" />
            <p className="text-base text-ink-body leading-relaxed">
              The visionary behind Cashmere Events brings a wealth of cross-sector experience and a
              disciplined passion for creating extraordinary organizational experiences. With a
              background spanning mass and mid media, FMCG, Social & Behavior Change (SBC),
              human-centered design, and agriculture, Christina has orchestrated high-profile events
              ranging from USAID and KOICA national project launches to flagship commercial product reveals.
            </p>
            <p className="text-base text-ink-body leading-relaxed">
              Her keen eye for detail, strategy-first approach to event design, and commitment to
              institutional credibility have earned Cashmere Events a trusted reputation among
              international organizations, diplomatic missions, and leading Ethiopian enterprises.
            </p>

            <div className="pt-4">
              <Link
                href="/booking"
                className="btn-glint inline-flex items-center gap-2 bg-emerald-brand text-ivory hover:bg-emerald-deep px-7 py-3.5 text-xs uppercase tracking-[0.18em] font-semibold"
              >
                <CalendarCheck className="w-4 h-4 text-cashmere-blush" />
                <span>Book a Consultation with Our Team</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Team Roles & Brand Ambassadors */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-16">
          <div>
            <div className="max-w-2xl space-y-3 mb-10">
              <SectionEyebrow label="Team Structure" />
              <h2 className="font-serif text-3xl sm:text-4xl text-emerald-brand">
                Core Leadership & Production Units
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {leadershipRoles.map((unit) => (
                <div
                  key={unit.role}
                  className="bg-ivory-card border border-cashmere-sand/70 p-7 shadow-card"
                >
                  <h3 className="font-serif text-2xl text-emerald-brand mb-3">{unit.role}</h3>
                  <p className="text-sm text-ink-body leading-relaxed">{unit.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Brand Ambassadors from Profile */}
          <div className="bg-emerald-brand text-ivory p-8 sm:p-12 border border-emerald-border">
            <div className="max-w-2xl space-y-2 mb-10">
              <SectionEyebrow label="Extending Your Reach" dark />
              <h2 className="font-serif text-3xl sm:text-4xl text-ivory">
                Corporate Brand Ambassadors
              </h2>
              <p className="text-sm text-ivory/80 leading-relaxed">
                Our brand ambassadors support corporate communication objectives by extending event
                visibility and reinforcing brand messaging through trusted voices across Ethiopian media.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {BRAND_AMBASSADORS.map((amb) => (
                <div
                  key={amb.name}
                  className="bg-emerald-deep/60 border border-emerald-border p-6 flex flex-col sm:flex-row gap-6 items-center sm:items-start"
                >
                  <img
                    src={amb.image}
                    alt={amb.name}
                    className="w-28 h-28 rounded-full object-cover border-2 border-cashmere-blush shrink-0"
                  />
                  <div className="space-y-3 text-center sm:text-left">
                    <div>
                      <h3 className="font-serif text-2xl text-ivory">{amb.name}</h3>
                      <p className="text-xs uppercase tracking-[0.18em] text-cashmere-blush">
                        {amb.role}
                      </p>
                    </div>
                    <div className="flex flex-wrap justify-center sm:justify-start gap-5">
                      {amb.metrics.map((m) => (
                        <div key={m.label}>
                          <span className="font-serif text-2xl text-ivory block">{m.value}</span>
                          <span className="text-[11px] text-ivory/70">{m.label}</span>
                        </div>
                      ))}
                    </div>
                    <ul className="space-y-1 text-xs text-ivory/80">
                      {amb.credentials.map((cred) => (
                        <li key={cred} className="inline-flex items-center gap-1.5 mr-3">
                          <Check className="w-3 h-3 text-cashmere-blush" />
                          <span>{cred}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Clients & Collaborations */}
      <section className="py-20 bg-ivory-soft border-t border-cashmere-sand/60">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-14">
          <div>
            <SectionEyebrow label="Trusted By" />
            <h2 className="font-serif text-3xl sm:text-4xl text-emerald-brand mt-2 mb-8">
              Our Corporate & Institutional Clients
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {CLIENT_LOGOS.map((c) => (
                <div
                  key={c.name}
                  className="bg-ivory-card border border-cashmere-sand/60 p-4 h-24 flex items-center justify-center"
                >
                  <img src={c.image} alt={c.name} className="max-h-14 w-auto object-contain" />
                </div>
              ))}
            </div>
          </div>

          <div>
            <SectionEyebrow label="Partners & Collaborations" />
            <h2 className="font-serif text-3xl sm:text-4xl text-emerald-brand mt-2 mb-8">
              Brands We Worked With
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {PARTNER_LOGOS.map((p) => (
                <div
                  key={p.name}
                  className="bg-ivory-card border border-cashmere-sand/60 p-4 h-24 flex items-center justify-center"
                >
                  <img src={p.image} alt={p.name} className="max-h-14 w-auto object-contain" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
