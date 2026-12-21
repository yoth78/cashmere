import type { Metadata } from 'next';
import {
  Cormorant_Garamond,
  Noto_Naskh_Arabic,
  Noto_Sans_Arabic,
  Noto_Sans_Ethiopic,
  Noto_Serif_Ethiopic,
  Plus_Jakarta_Sans,
} from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/components/LanguageContext';
import { PageTranslator } from '@/components/PageTranslator';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { BRAND_CONTACT } from '@/lib/data';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

// Ethiopic fonts for the Amharic version (only downloaded when Amharic text is on screen).
const notoSansEthiopic = Noto_Sans_Ethiopic({
  subsets: ['ethiopic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-ethiopic-sans',
  display: 'swap',
  preload: false,
});

const notoSerifEthiopic = Noto_Serif_Ethiopic({
  subsets: ['ethiopic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-ethiopic-serif',
  display: 'swap',
  preload: false,
});

// Arabic fonts (only downloaded when Arabic text is on screen).
const notoSansArabic = Noto_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-arabic-sans',
  display: 'swap',
  preload: false,
});

const notoNaskhArabic = Noto_Naskh_Arabic({
  subsets: ['arabic'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-arabic-serif',
  display: 'swap',
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
      (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000')
  ),
  title: {
    default: 'Cashmere Events | Corporate Event Planner Addis Ababa, Ethiopia',
    template: '%s | Cashmere Events Ethiopia',
  },
  description:
    'Cashmere Events is an Addis Ababa-first corporate event management company in Ethiopia specializing exclusively in product launches, opening ceremonies, conferences, workshops, and institutional events.',
  keywords: [
    'Corporate Event Planner Addis Ababa',
    'Event Management Company Ethiopia',
    'Corporate Event Planning Addis',
    'Cashmere Events Ethiopia',
    'Product Launch Planner Ethiopia',
    'NGO Event Management Addis Ababa',
  ],
  openGraph: {
    title: 'Cashmere Events — Unforgettable Experiences | Corporate Events Ethiopia',
    description:
      'Strategy-led corporate, institutional, and organizational event planning in Addis Ababa, Ethiopia.',
    type: 'website',
    locale: 'en_US',
    siteName: 'Cashmere Events',
    images: [
      {
        url: '/images/brand/events/jetour-vehicle-unveil.jpg',
        width: 1200,
        height: 630,
        alt: 'Cashmere Events Corporate Production in Addis Ababa',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessSchema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: BRAND_CONTACT.companyName,
    description:
      'Corporate, institutional, and organizational event planning and management company in Addis Ababa, Ethiopia. Exclusively serving businesses, NGOs, and institutions.',
    slogan: BRAND_CONTACT.tagline,
    telephone: BRAND_CONTACT.phoneDisplay,
    email: BRAND_CONTACT.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Bole Sub-City',
      addressLocality: 'Addis Ababa',
      addressCountry: 'ET',
    },
    areaServed: ['Addis Ababa', 'Adama', 'Bishoftu', 'Hawassa', 'Bahir Dar', 'Ethiopia'],
    founder: {
      '@type': 'Person',
      name: BRAND_CONTACT.founder,
      jobTitle: BRAND_CONTACT.founderRole,
    },
    sameAs: [BRAND_CONTACT.instagram, BRAND_CONTACT.tiktok, BRAND_CONTACT.linkedin],
  };

  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable} ${notoSansEthiopic.variable} ${notoSerifEthiopic.variable} ${notoSansArabic.variable} ${notoNaskhArabic.variable}`}>
      <body className="min-h-screen flex flex-col bg-ivory text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        <LanguageProvider>
          <PageTranslator />
          <Navbar />
          <main className="relative flex-1 pt-24 sm:pt-28">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
