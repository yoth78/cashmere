export interface CoreService {
  id: string;
  slug: string;
  title: string;
  shortDesc: string;
  description: string;
  included: string[];
  defaultPriceRange: string;
  startingEtb: number;
  iconName: string;
}

export interface PlanningScope {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  priceModifierLabel: string;
}

export interface CorporatePackage {
  id: string;
  name: string;
  tier: string;
  tagline: string;
  startingEtb: number;
  priceRangeLabel: string;
  guestCapacity: string;
  idealFor: string;
  deliverables: string[];
  featured?: boolean;
}

export interface PortfolioItem {
  id: string;
  slug: string;
  title: string;
  category:
    | 'Launch Events'
    | 'Workshops & Trainings'
    | 'Corporate Briefings'
    | 'Conferences'
    | 'Institutional Events';
  client: string;
  venue: string;
  city: string;
  dateLabel: string;
  coverImage: string;
  gallery: string[];
  overview: string;
  objectives: string[];
  outcomes: string[];
  instagramUrl?: string;
  tiktokUrl?: string;
  videoLabel?: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  eventType: string;
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface SiteStats {
  yearsExperience: string;
  eventsDelivered: string;
  clientSatisfaction: string;
  institutionalPartners: string;
}

export const BRAND_CONTACT = {
  companyName: 'Cashmere Events',
  tagline: 'Unforgettable Experiences',
  founder: 'Christina Mishell',
  founderRole: 'Founder & Executive Manager',
  phoneDisplay: '+251 983 344 761',
  phoneRaw: '+251983344761',
  whatsappNumber: '251983344761',
  email: 'christina.r.mishell@gmail.com',
  city: 'Addis Ababa',
  country: 'Ethiopia',
  address: 'Bole Sub-City, Addis Ababa, Ethiopia',
  businessHours: 'Mon – Fri: 8:30 AM – 6:00 PM EAT | Sat: 9:00 AM – 2:00 PM EAT',
  instagram: 'https://www.instagram.com/cashmereevents.et/',
  tiktok: 'https://www.tiktok.com/@cashmereevents.et',
  linkedin: 'https://www.linkedin.com/company/cashmere-events-ethiopia/',
};

export const DEFAULT_STATS: SiteStats = {
  yearsExperience: '7+',
  eventsDelivered: '65+',
  clientSatisfaction: '98%',
  institutionalPartners: '25+',
};

export const CORE_SERVICES: CoreService[] = [
  {
    id: 'launch-events',
    slug: 'launch-events',
    title: 'Launch Events',
    shortDesc:
      'Product, brand, and campaign unveilings engineered for executive media presence and audience resonance.',
    description:
      'From flagship automotive introductions to national NGO program launches, we architect high-visibility launch moments that align every visual, ceremonial, and digital touchpoint with your brand.',
    included: [
      'Event concept, staging & ceremonial reveal design',
      'Guest generation, VIP & media protocol management',
      'Audio-visual production, lighting & branded installations',
      'Photo, video, live switching & post-event evaluation',
    ],
    defaultPriceRange: 'ETB 320,000 – 950,000+',
    startingEtb: 320000,
    iconName: 'Sparkles',
  },
  {
    id: 'opening-ceremonies',
    slug: 'opening-ceremonies',
    title: 'Opening Ceremonies',
    shortDesc:
      'Dignified ribbon cuttings, facility inaugurations, and institutional milestones delivered with protocol precision.',
    description:
      'Structured ceremonial programming for headquarters openings, embassy receptions, real estate unveilings, and ministerial inaugurations across Ethiopia.',
    included: [
      'Ceremonial ribbon-cutting & VIP protocol choreography',
      'Multilingual MCs (English, Amharic, Arabic, French)',
      'Custom architectural branding & partial/full venue decor',
      'Professional ushers, security coordination & hospitality',
    ],
    defaultPriceRange: 'ETB 240,000 – 680,000',
    startingEtb: 240000,
    iconName: 'Award',
  },
  {
    id: 'corporate-workshops',
    slug: 'corporate-workshops',
    title: 'Corporate Workshops',
    shortDesc:
      'Focused strategy sessions, innovation labs, and stakeholder co-creation workshops designed for outcomes.',
    description:
      'Measured, distraction-free workshop environments tailored for executive leadership teams, donors, and technical cohorts in Addis Ababa and regional hubs.',
    included: [
      'Venue sourcing, room acoustics & breakout configuration',
      'Facilitation toolkit, projection, audio & high-speed connectivity',
      'Curated corporate catering & refreshment cadence',
      'On-site coordinator & structured session timing',
    ],
    defaultPriceRange: 'ETB 120,000 – 380,000',
    startingEtb: 120000,
    iconName: 'Compass',
  },
  {
    id: 'trainings-meetings',
    slug: 'trainings-meetings',
    title: 'Trainings & Meetings',
    shortDesc:
      'Multi-day capacity building, board meetings, and institutional roundtables managed end-to-end.',
    description:
      'Dependable operational systems for recurring trainings, quarterly executive board meetings, and partner alignments—keeping schedules crisp and participants engaged.',
    included: [
      'Delegate registration, badges & printed briefing packs',
      'Multi-day AV, recording & hybrid live-switching setups',
      'Travel/accommodation vendor coordination where required',
      'Daily budget tracking & attendance reporting',
    ],
    defaultPriceRange: 'ETB 95,000 – 290,000',
    startingEtb: 95000,
    iconName: 'Briefcase',
  },
  {
    id: 'conferences-briefings',
    slug: 'conferences-briefings',
    title: 'Conferences & Briefings',
    shortDesc:
      'High-stakes corporate briefings, partner summits, and multi-speaker conferences with broadcast polish.',
    description:
      'Seamless multi-camera live switching, stage management, and press-ready briefing environments built for multinational enterprises, tech leaders, and diplomatic missions.',
    included: [
      'Keynote stage design, LED/projection & simultaneous interpretation support',
      'Multi-camera live streaming & live switching broadcast',
      'Press kit coordination, media check-in & executive greenroom',
      'Comprehensive post-event analytics & media summary',
    ],
    defaultPriceRange: 'ETB 450,000 – 1,400,000+',
    startingEtb: 450000,
    iconName: 'Mic2',
  },
  {
    id: 'team-building',
    slug: 'team-building',
    title: 'Team Building Activities',
    shortDesc:
      'Purpose-built corporate retreats and leadership alignment programs in Addis Ababa, Bishoftu, and Adama.',
    description:
      'Structured organizational retreats that strengthen cross-functional collaboration, leadership alignment, and company culture without losing executive polish.',
    included: [
      'Retreat venue selection (Addis, Bishoftu, Adama, Hawassa)',
      'Structured team challenges, facilitator & MC coordination',
      'Transport, hospitality & branded team merchandise',
      'Highlight photography & internal culture recap reel',
    ],
    defaultPriceRange: 'ETB 160,000 – 480,000',
    startingEtb: 160000,
    iconName: 'Users',
  },
];

export const PLANNING_SCOPES: PlanningScope[] = [
  {
    id: 'full-planning',
    title: 'Full Event Planning & Management',
    subtitle: 'End-to-End Strategic Stewardship',
    description:
      'From initial concept architecture and budget modeling to vendor contracting, guest generation, live production, and post-event evaluation.',
    deliverables: [
      'Dedicated Lead Producer & full operations team',
      'Concept, spatial design, venue & all vendor procurement',
      'Guest generation, RSVPs, MCs, ushers & live production',
      'Complete budget stewardship & post-event impact report',
    ],
    priceModifierLabel: 'Comprehensive Turnkey Scope',
  },
  {
    id: 'partial-planning',
    title: 'Partial Planning',
    subtitle: 'Targeted Production & Vendor Integration',
    description:
      'Ideal for organizations with an internal communications team that need Cashmere Events to own key pillars—such as production, decor, MCs, or guest logistics.',
    deliverables: [
      'Audit of existing venue/vendor commitments',
      'Procurement of remaining specialized production & talent',
      'Run-of-show engineering & technical rehearsals',
      'Full on-site management during event execution',
    ],
    priceModifierLabel: 'Custom Modular Scope',
  },
  {
    id: 'day-of-coordination',
    title: 'Day-of Coordination',
    subtitle: 'Precision Run-of-Show Execution',
    description:
      'When your team has completed planning and contracting, our on-site command unit steps in prior to event week to direct setup, vendors, speakers, and breakdown.',
    deliverables: [
      'Pre-event vendor briefing & master timeline takeover',
      'Site inspection, load-in supervision & AV soundcheck',
      'Stage calling, VIP ushering & contingency handling',
      'Post-event strike & venue handover verification',
    ],
    priceModifierLabel: 'Execution & Stage Command',
  },
];

export const THIRTEEN_CAPABILITIES = [
  { num: '01', title: 'Event Concept and Design', desc: 'Crafting unique, impactful concepts aligned with your brand vision.' },
  { num: '02', title: 'Venue Selection and Management', desc: 'Identifying and securing premier corporate venues across Ethiopia.' },
  { num: '03', title: 'Vendor Coordination and Management', desc: 'Liaising with vetted top-tier suppliers for seamless integration.' },
  { num: '04', title: 'Event Logistics and On-Site Management', desc: 'Setup-to-breakdown operational oversight and live issue resolution.' },
  { num: '05', title: 'Photo and Video Production', desc: 'Editorial photography and executive recap videography.' },
  { num: '06', title: 'Live Streaming and Live Switching', desc: 'Multi-camera live switching extending your reach beyond the room.' },
  { num: '07', title: 'Budget Management', desc: 'Transparent financial tracking and cost-efficiency controls.' },
  { num: '08', title: 'Marketing and Promotion', desc: 'Pre-event campaign momentum and digital ambassador amplification.' },
  { num: '09', title: 'Post-Event Evaluation', desc: 'Comprehensive post-event reporting and measurable feedback synthesis.' },
  { num: '10', title: 'Event Material and Equipment Rental', desc: 'Staging, AV arrays, LED displays, and branded installations.' },
  { num: '11', title: 'Venue Decor', desc: 'Branded environments, thematic styling, and ceremonial ribbon setups.' },
  { num: '12', title: 'MCs and Ushers', desc: 'Multilingual MCs (English, Arabic, Amharic, French) and trained ushers.' },
  { num: '13', title: 'Guest Generation', desc: 'Strategic audience curation and VIP invitation management.' },
];

export const CORPORATE_PACKAGES: CorporatePackage[] = [
  {
    id: 'executive-briefing',
    name: 'Executive Briefing',
    tier: 'Tier 01',
    tagline: 'Precision-run boardrooms, press briefings & partner roundtables',
    startingEtb: 145000,
    priceRangeLabel: 'From ETB 145,000',
    guestCapacity: '15 – 60 Executives',
    idealFor: 'Partner briefings, diplomatic meetings, press roundtables & board summits',
    deliverables: [
      'Venue sourcing & boardroom/briefing layout management',
      'Branded backdrop, podium styling & printed agenda collateral',
      'Professional audio, presentation display & recording',
      'Dedicated on-site coordinator & 2 trained corporate ushers',
      'Editorial photography coverage (same-week delivery)',
    ],
  },
  {
    id: 'workshop-summit',
    name: 'Workshop & Training Suite',
    tier: 'Tier 02',
    tagline: 'Structured multi-session learning & organizational retreats',
    startingEtb: 240000,
    priceRangeLabel: 'From ETB 240,000',
    guestCapacity: '40 – 120 Delegates',
    idealFor: 'NGO capacity workshops, corporate trainings & leadership offsites',
    deliverables: [
      'Full venue, breakout space & catering cadence coordination',
      'Delegate check-in desk, badges & custom training kits',
      'AV support, wireless mics & technical moderation',
      'Multilingual MC/facilitator support (Amharic / English)',
      'Photography, highlight reel & post-event feedback report',
    ],
  },
  {
    id: 'brand-launch',
    name: 'Corporate Launch Signature',
    tier: 'Tier 03',
    tagline: 'High-impact product, brand & institutional launch production',
    startingEtb: 480000,
    priceRangeLabel: 'From ETB 480,000',
    guestCapacity: '80 – 250+ Guests',
    idealFor: 'Product introductions, opening ceremonies & national campaign launches',
    featured: true,
    deliverables: [
      'End-to-end concept, spatial branding & ceremonial reveal design',
      'Guest generation, VIP RSVP concierge & media desk',
      'Full staging, lighting, LED backdrop & ceremonial decor',
      'Multilingual MC, protocol team & 6+ corporate ushers',
      'Multi-camera photo/video production + optional ambassador reach',
      'Comprehensive budget management & post-event ROI dossier',
    ],
  },
  {
    id: 'institutional-flagship',
    name: 'Institutional Flagship Conference',
    tier: 'Tier 04',
    tagline: 'Turnkey national conferences, multi-donor launches & broadcast events',
    startingEtb: 850000,
    priceRangeLabel: 'From ETB 850,000',
    guestCapacity: '200 – 600+ Delegates',
    idealFor: 'International conferences, ministry launches & multinational annual summits',
    deliverables: [
      'Dedicated Executive Producer & 10-person operations command',
      'Multi-camera live streaming & live switching broadcast setup',
      'Simultaneous interpretation coordination & VIP protocol security',
      'Full vendor, hotel, exhibition booth & equipment management',
      'Media relations support, press coverage tracking & executive report',
    ],
  },
];

export const SEED_PORTFOLIO: PortfolioItem[] = [
  {
    id: 'jetour-x70-launch',
    slug: 'jetour-x70-cdm-hybrid-launch',
    title: 'Jetour X70 C-DM Hybrid Introduction & Executive Reveal',
    category: 'Launch Events',
    client: 'Jetour Ethiopia',
    venue: 'Jetour Flagship Showroom',
    city: 'Addis Ababa',
    dateLabel: 'Corporate Automotive Launch',
    coverImage: '/images/brand/events/jetour-vehicle-unveil.jpg',
    gallery: [
      '/images/brand/events/jetour-vehicle-unveil.jpg',
      '/images/brand/events/jetour-x70-setup.jpg',
      '/images/brand/events/jetour-leadership-launch.jpg',
      '/images/brand/events/jetour-x50-launch.jpg',
      '/images/brand/events/jetour-executive-briefing.jpg',
    ],
    overview:
      'Cashmere Events orchestrated the flagship Ethiopian market introduction for Jetour’s X70 C-DM Hybrid and X50 lineup, uniting automotive executives, institutional buyers, and digital media creators in an orchestrated showroom reveal.',
    objectives: [
      'Position Jetour as an innovative hybrid mobility leader in Ethiopia.',
      'Choreograph a ceremonial vehicle signing and VIP media reveal.',
      'Extend launch visibility across business press and social channels.',
    ],
    outcomes: [
      'Seamless showroom spatial styling with branded cocktail tables and digital LED displays.',
      'High-turnout VIP executive attendance and live media coverage.',
      'Unified photo/video archive ready for regional campaign syndication.',
    ],
    instagramUrl: 'https://www.instagram.com/cashmereevents.et/',
    tiktokUrl: 'https://www.tiktok.com/@cashmereevents.et',
    videoLabel: 'Jetour X70 C-DM Launch Recap Reel',
  },
  {
    id: 'usaid-healthy-behaviors',
    slug: 'usaid-healthy-behaviors-activity-launch',
    title: 'USAID Healthy Behaviors Activity National Launch',
    category: 'Institutional Events',
    client: 'USAID Ethiopia & FHI 360',
    venue: 'Sheraton Addis / Diplomatic Ballroom',
    city: 'Addis Ababa',
    dateLabel: 'Institutional Program Launch',
    coverImage: '/images/brand/events/usaid-launch-1.jpg',
    gallery: [
      '/images/brand/events/usaid-launch-1.jpg',
      '/images/brand/events/usaid-launch-2.jpg',
    ],
    overview:
      'Led by Founder Christina Mishell, this high-protocol institutional launch introduced the USAID Healthy Behaviors Activity to government ministry officials, implementing partners, and diplomatic leadership.',
    objectives: [
      'Translate multi-stakeholder public health messaging into a memorable ceremonial reveal.',
      'Coordinate diplomatic protocol, ministerial remarks, and partner visibility.',
    ],
    outcomes: [
      'Executed custom interactive puzzle-piece pledge reveal on stage.',
      'Delivered disciplined timeline adherence across keynote addresses and press briefings.',
    ],
    instagramUrl: '',
    tiktokUrl: '',
    videoLabel: 'Institutional Ceremony Highlight',
  },
  {
    id: 'ibm-partners-briefing',
    slug: 'ibm-partners-briefing-event',
    title: 'IBM Partners Executive Briefing',
    category: 'Corporate Briefings',
    client: 'IBM & Regional Enterprise Partners',
    venue: 'Executive Conference Suite',
    city: 'Addis Ababa',
    dateLabel: 'Enterprise Briefing',
    coverImage: '/images/brand/events/ibm-partners-briefing.jpg',
    gallery: [
      '/images/brand/events/ibm-partners-briefing.jpg',
      '/images/brand/events/executive-panel-discussion.jpg',
      '/images/brand/events/tbm-corporate-briefing.jpg',
    ],
    overview:
      'A focused, broadcast-ready corporate briefing bringing together IBM representatives, enterprise technology partners, and institutional decision-makers for strategic alignment and press interviews.',
    objectives: [
      'Deliver crisp executive staging and studio-lit interview production.',
      'Ensure frictionless technical briefing logistics for C-suite delegates.',
    ],
    outcomes: [
      'Professional multi-angle video production and executive press interviews.',
      'Tightly paced 3-hour briefing with zero AV downtime.',
    ],
    instagramUrl: '',
    tiktokUrl: '',
    videoLabel: 'Executive Briefing Media Coverage',
  },
  {
    id: 'shape2-koica-launch',
    slug: 'shape2-project-launch-koica-ethiopia',
    title: 'SHaPE2 Project Launch & National Media Broadcast',
    category: 'Conferences',
    client: 'KOICA Ethiopia & Ministry Partners',
    venue: 'National Conference Hall',
    city: 'Addis Ababa',
    dateLabel: 'Bilateral Institutional Launch',
    coverImage: '/images/brand/events/shape2-koica-1.jpg',
    gallery: [
      '/images/brand/events/shape2-koica-1.jpg',
      '/images/brand/events/shape2-koica-2.jpg',
      '/images/brand/events/shape2-koica-3.jpg',
      '/images/brand/events/shape2-koica-4.jpg',
    ],
    overview:
      'A bilateral institutional conference and mass media campaign launch hosted in partnership with KOICA Ethiopia, featuring ministerial keynotes, panel dialogues, and national television broadcast integration (EBS TV).',
    objectives: [
      'Integrate live broadcast television feeds with formal diplomatic staging.',
      'Manage bilingual Amharic-English press briefing and panel programming.',
    ],
    outcomes: [
      'Featured on national television news and live studio follow-up coverage.',
      'Flawless diplomatic flag protocol and multi-stakeholder panel moderation.',
    ],
    instagramUrl: '',
    tiktokUrl: '',
    videoLabel: 'EBS Broadcast & Conference Highlights',
  },
  {
    id: 'hulu-beteina-launch',
    slug: 'hulu-beteina-launch-fhi360-moh',
    title: 'Hulu Beteina National Platform Launch',
    category: 'Institutional Events',
    client: 'FHI 360 and Ministry of Health (MoH)',
    venue: 'Addis Ababa Institutional Hall',
    city: 'Addis Ababa',
    dateLabel: 'Public Health Launch',
    coverImage: '/images/brand/events/hulu-beteina-launch-1.jpg',
    gallery: [
      '/images/brand/events/hulu-beteina-launch-1.jpg',
      '/images/brand/events/hulu-beteina-launch-2.jpg',
    ],
    overview:
      'Ceremonial curtain-reveal launch for the Hulu Beteina initiative in collaboration with FHI 360 and the Ethiopian Ministry of Health, uniting health sector leaders, NGO partners, and regional teams.',
    objectives: [
      'Design a signature physical reveal moment symbolizing public health accessibility.',
      'Coordinate high-level MoH leadership attendance and group stakeholder documentation.',
    ],
    outcomes: [
      'High-impact ceremonial curtain unveiling of the Hulu Beteina identity.',
      'Structured stakeholder assembly with 100% schedule fidelity.',
    ],
  },
  {
    id: 'tbm-strategy-workshops',
    slug: 'tbm-corporate-briefing-and-strategy-workshops',
    title: 'Corporate Strategy Workshops & Leadership Briefings',
    category: 'Workshops & Trainings',
    client: 'TBM & Corporate Cohort Partners',
    venue: 'Elilly International Hotel',
    city: 'Addis Ababa',
    dateLabel: 'Executive Training & Workshop',
    coverImage: '/images/brand/events/strategy-workshop-session.jpg',
    gallery: [
      '/images/brand/events/strategy-workshop-session.jpg',
      '/images/brand/events/corporate-training-cohort.jpg',
      '/images/brand/events/executive-roundtable.jpg',
      '/images/brand/events/tbm-corporate-briefing.jpg',
    ],
    overview:
      'A series of structured corporate workshops, cohort trainings, and executive roundtables delivered across Addis Ababa’s premier business hotels—engineered for high focus, dialogue, and practical organizational takeaways.',
    objectives: [
      'Provide calm, well-paced room configurations optimized for collaboration.',
      'Handle complete venue contracting, AV projection, catering, and delegate flow.',
    ],
    outcomes: [
      'Consistent 98%+ participant satisfaction across multi-day training cohorts.',
      'Repeatable operational playbook for quarterly client briefings.',
    ],
  },
  {
    id: 'private-center-opening',
    slug: 'private-center-real-estate-launch',
    title: 'Private Center Real Estate Opening & Brand Unveiling',
    category: 'Launch Events',
    client: 'Private Center Real Estate',
    venue: 'Central Showcase Pavilion',
    city: 'Addis Ababa',
    dateLabel: 'Opening & Brand Launch',
    coverImage: '/images/brand/events/private-center-launch.jpg',
    gallery: [
      '/images/brand/events/private-center-launch.jpg',
      '/images/brand/events/opening-ribbon-cutting.jpg',
      '/images/brand/events/ceremonial-launch-ribbon.jpg',
      '/images/brand/events/corporate-networking-reception.jpg',
      '/images/brand/events/cultural-brand-showcase.jpg',
    ],
    overview:
      'Full-service opening ceremony and investor reception featuring ceremonial ribbon cutting, multilingual MC hosting, curated Ethiopian cultural showcase, and branded networking environments.',
    objectives: [
      'Create an elevated, investor-ready corporate atmosphere.',
      'Blend formal ribbon-cutting protocol with warm Ethiopian corporate hospitality.',
    ],
    outcomes: [
      'Seamless guest flow across ceremonial opening, showcase tour, and executive reception.',
      'Strong visual brand presence across press and stakeholder channels.',
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'Cashmere Events brought rare operational discipline to our partner briefing in Addis Ababa. Every technical rehearsal, media setup, and protocol detail was handled before we even arrived on site.',
    author: 'Regional Partner Lead',
    role: 'Enterprise Channels & Alliances',
    organization: 'Technology & Enterprise Partner Cohort',
    eventType: 'Corporate Briefing',
  },
  {
    id: 't2',
    quote:
      'Christina and her team understand the protocol sensitivity required for ministry and donor launches. From ceremonial design to guest flow, the entire launch felt calm, dignified, and deeply aligned with our mission.',
    author: 'Program Communications Director',
    role: 'Public Health & Development Sector',
    organization: 'International NGO & Ministry Launch',
    eventType: 'Institutional Launch',
  },
  {
    id: 't3',
    quote:
      'Our flagship vehicle introduction demanded executive polish and strong digital reach. Cashmere Events delivered an unforgettable showroom transformation, seamless VIP hosting, and compelling visual coverage.',
    author: 'Head of Brand & Marketing',
    role: 'Automotive Mobility',
    organization: 'Commercial Brand Launch Client',
    eventType: 'Product Launch Event',
  },
  {
    id: 't4',
    quote:
      'We needed a partner who operates with structure rather than guesswork. Their budget transparency, multilingual MC talent, and measured design aesthetic made our multi-day workshop effortless.',
    author: 'Operations & People Lead',
    role: 'Financial & Innovation Ecosystem',
    organization: 'Corporate Workshop Client, Addis Ababa',
    eventType: 'Corporate Workshop',
  },
];

export const CORPORATE_FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Scope & Focus',
    question: 'Does Cashmere Events exclusively serve corporate and institutional clients?',
    answer:
      'Yes. Cashmere Events focuses 100% on corporate, institutional, diplomatic, and organizational events—including product launches, opening ceremonies, conferences, workshops, trainings, and team building. We do not plan weddings, birthdays, or private social celebrations.',
  },
  {
    id: 'faq-2',
    category: 'Pricing & Budgeting',
    question: 'How is pricing structured in ETB and when do we receive a formal quote?',
    answer:
      'Pricing depends on event format, guest count, city, venue tier, and technical production scope (such as multi-camera live switching or custom staging). You can use our Build Your Package Estimator for an instant ETB ballpark, and we issue a transparent, line-item ETB proposal within 48 hours of your discovery consultation.',
  },
  {
    id: 'faq-3',
    category: 'Planning Timelines',
    question: 'How far in advance should our organization book Cashmere Events?',
    answer:
      'For large-scale product launches, conferences, or institutional ceremonies (150+ guests), we recommend 6 to 10 weeks of lead time. Executive briefings, corporate trainings, and workshops (20–100 guests) can typically be mobilized in 2 to 4 weeks depending on venue availability.',
  },
  {
    id: 'faq-4',
    category: 'Payment Terms',
    question: 'What are your standard corporate payment and invoicing terms?',
    answer:
      'We issue formal corporate invoices with TIN/business documentation suitable for companies, NGOs, and embassies. Standard terms are 50% mobilization deposit upon contract signing to lock venue and key production vendors, 30% two weeks prior to event date, and 20% upon final delivery/post-event reconciliation (custom institutional procurement schedules can be accommodated).',
  },
  {
    id: 'faq-5',
    category: 'Cancellations & Rescheduling',
    question: 'How do you handle rescheduling, postponements, or cancellations?',
    answer:
      'Corporate schedules shift. Rescheduling with at least 21 days notice carries zero Cashmere management penalty; we transfer our planning credit to your new date and negotiate vendor date transfers on your behalf. For cancellations, third-party vendor commitments already incurred are reconciled transparently at cost.',
  },
  {
    id: 'faq-6',
    category: 'Scope Changes',
    question: 'Can we adjust guest counts, AV requirements, or planning scope after booking?',
    answer:
      'Yes. Scope adjustments—such as adding live switching, extra breakout rooms, multilingual MCs, or increased guest capacity—are documented via a concise Change Order with updated ETB pricing and timeline impact before execution, ensuring full budget control.',
  },
];

export const CLIENT_LOGOS = [
  { name: 'wingu.africa', image: '/images/brand/clients/client-wingu-africa.jpg' },
  { name: 'Jetour', image: '/images/brand/clients/client-jetour.jpg' },
  { name: 'IBM', image: '/images/brand/clients/client-ibm.jpg' },
  { name: 'Embassy of Brazil Addis Ababa', image: '/images/brand/clients/client-embassy-brazil.jpg' },
  { name: 'Institutional Partner', image: '/images/brand/clients/client-ethiopian-seal.jpg' },
  { name: 'pawaPay', image: '/images/brand/clients/client-pawapay.jpg' },
  { name: 'Ashley Furniture Industries', image: '/images/brand/clients/client-ashley-furniture.jpg' },
  { name: 'Kerchanshe Coffee', image: '/images/brand/clients/client-kerchanshe-coffee.jpg' },
  { name: 'PSI Ethiopia', image: '/images/brand/clients/client-psi-ethiopia.jpg' },
  { name: 'Hamlin Fistula Ethiopia', image: '/images/brand/clients/client-hamlin-fistula.jpg' },
  { name: 'Private Center Real Estate', image: '/images/brand/clients/client-private-center.jpg' },
  { name: 'Limu Coffee', image: '/images/brand/clients/client-limu-coffee.jpg' },
  { name: 'Axiz', image: '/images/brand/clients/client-axiz.jpg' },
  { name: 'TBM', image: '/images/brand/clients/client-tbm.jpg' },
  { name: 'iceaddis', image: '/images/brand/clients/client-iceaddis.jpg' },
];

export const PARTNER_LOGOS = [
  { name: 'BGI Ethiopia', image: '/images/brand/clients/partner-bgi-ethiopia.jpg' },
  { name: 'KOBA Patisserie & Bakery', image: '/images/brand/clients/partner-koba-bakery.jpg' },
  { name: 'Dashen Bank', image: '/images/brand/clients/partner-dashen-bank.jpg' },
  { name: 'Elilly International Hotel', image: '/images/brand/clients/partner-elilly-hotel.jpg' },
  { name: 'Elevated Spirits Marathon', image: '/images/brand/clients/partner-elevated-spirits-marathon.jpg' },
  { name: '1888 EC', image: '/images/brand/clients/partner-1888-ec.jpg' },
  { name: 'Santim Pay', image: '/images/brand/clients/partner-santim-pay.jpg' },
  { name: 'The Wine Tribes & Co.', image: '/images/brand/clients/partner-wine-tribes.jpg' },
  { name: 'Ketema', image: '/images/brand/clients/partner-ketema.jpg' },
  { name: 'Global Shapers Community', image: '/images/brand/clients/partner-global-shapers.jpg' },
];

export const BRAND_AMBASSADORS = [
  {
    name: 'Hana Tadesse',
    role: 'Brand Ambassador — Instagram & TikTok',
    image: '/images/brand/team/hana-tadesse.jpg',
    metrics: [
      { label: 'Instagram Followers', value: '77.6K' },
      { label: 'TikTok Followers', value: '103.3K' },
    ],
    credentials: ['Nahoo TV Host', 'Fashion Designer', 'Digital Media Voice'],
  },
  {
    name: 'Beantamlack Feleke',
    role: 'Brand Ambassador — X (Twitter) & LinkedIn',
    image: '/images/brand/team/beantamlack-feleke.jpg',
    metrics: [
      { label: 'X (Twitter) Followers', value: '41.2K' },
      { label: 'LinkedIn Followers', value: '3,500' },
    ],
    credentials: ['Canal+ TV Host', 'Bank of Abyssinia Digital Ambassador', 'Leadership Coach'],
  },
];

export const ETHIOPIAN_CITIES = [
  { id: 'addis-ababa', name: 'Addis Ababa', multiplier: 1.0 },
  { id: 'adama', name: 'Adama', multiplier: 1.08 },
  { id: 'bishoftu', name: 'Bishoftu', multiplier: 1.06 },
  { id: 'hawassa', name: 'Hawassa', multiplier: 1.15 },
  { id: 'bahir-dar', name: 'Bahir Dar', multiplier: 1.18 },
  { id: 'dire-dawa', name: 'Dire Dawa', multiplier: 1.18 },
];

export const ESTIMATOR_SERVICES = [
  { id: 'concept-design', label: 'Event Concept & Spatial Design', costEtb: 45000 },
  { id: 'venue-mgmt', label: 'Venue Selection & Logistics', costEtb: 35000 },
  { id: 'av-staging', label: 'Staging, Lighting & AV Rental', costEtb: 85000 },
  { id: 'photo-video', label: 'Photo & Video Production', costEtb: 55000 },
  { id: 'livestream', label: 'Live Streaming & Multi-Cam Switching', costEtb: 75000 },
  { id: 'decor-branding', label: 'Branded Venue Decor & Ceremonial Setup', costEtb: 65000 },
  { id: 'mcs-ushers', label: 'Multilingual MCs & Corporate Ushers', costEtb: 38000 },
  { id: 'guest-gen', label: 'Guest Generation & VIP RSVP Desk', costEtb: 42000 },
  { id: 'marketing-ambassadors', label: 'Digital Promotion & Ambassador Reach', costEtb: 90000 },
];

export const UI_TRANSLATIONS = {
  en: {
    navHome: 'Home',
    navServices: 'Services',
    navPortfolio: 'Portfolio',
    navPackages: 'Packages',
    navAbout: 'About',
    navFaq: 'FAQ',
    navContact: 'Contact',
    bookCta: 'Book a Consultation',
    viewPortfolio: 'View Portfolio',
    corporateBadge: 'Exclusively Corporate, Institutional & Organizational Events',
    tagline: 'Unforgettable Experiences',
    heroHeadline: 'Strategy-Led Corporate Events Across Ethiopia.',
    heroSub:
      'From flagship product launches and diplomatic briefings to structured corporate workshops, Cashmere Events orchestrates brand-aligned experiences in Addis Ababa and beyond.',
    whatsappCta: 'Chat on WhatsApp',
    amharicNotice: '',
  },
  am: {
    navHome: 'መነሻ',
    navServices: 'አገልግሎቶች',
    navPortfolio: 'ሥራዎች',
    navPackages: 'ፓኬጆች',
    navAbout: 'ስለ እኛ',
    navFaq: 'ጥያቄዎች',
    navContact: 'ያግኙን',
    bookCta: 'ምክክር ይያዙ',
    viewPortfolio: 'ሥራዎችን ይመልከቱ',
    corporateBadge: 'ለኩባንያዎች፣ ተቋማት እና ድርጅቶች ብቻ የሚዘጋጁ ዝግጅቶች',
    tagline: 'የማይረሱ ልምዶች',
    heroHeadline: 'በስትራቴጂ የተመሩ የድርጅት ዝግጅቶች በኢትዮጵያ።',
    heroSub:
      'ከምርት ማስጀመሪያዎች እና ዲፕሎማሲያዊ ስብሰባዎች እስከ የድርጅት ወርክሾፖች ድረስ፣ ካሽሚር ኢቨንትስ በአዲስ አበባ እና በመላው ኢትዮጵያ ከፍተኛ ደረጃ ያላቸው ዝግጅቶችን ያዘጋጃል።',
    whatsappCta: 'በዋትስአፕ ያግኙን',
    amharicNotice:
      'Amharic preview active — full bilingual Amharic copy can be expanded from Admin Settings.',
  },
} as const;
