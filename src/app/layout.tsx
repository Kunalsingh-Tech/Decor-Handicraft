import type { Metadata, Viewport } from 'next';
import { Cormorant_Garamond, Manrope } from 'next/font/google';
import './globals.css';
import { BUSINESS_INFO } from '@/config/business';
import { StoreProvider } from '@/context/StoreContext';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { MobileBottomDock } from '@/components/layout/MobileBottomDock';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { SearchOverlay } from '@/components/layout/SearchOverlay';
import { QuickViewModal } from '@/components/product/QuickViewModal';
import { FloatingConcierge } from '@/components/layout/FloatingConcierge';
import { CinematicPreloader } from '@/components/motion/CinematicPreloader';
import { LuxuryCursor } from '@/components/motion/LuxuryCursor';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-serif',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#131921',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS_INFO.siteUrl),
  title: {
    default: 'DECOR HANDICRAFT — Crafted Beyond Time | Luxury Indian Handicrafts',
    template: '%s | DECOR HANDICRAFT',
  },
  description:
    'Discover sculptural brass bowls, decorative trays, vases, candle holders, resin and horn accents crafted in India by DECOR HANDICRAFT.',
  keywords: [
    'DECOR HANDICRAFT',
    'luxury Indian handicrafts',
    'hand-hammered brass bowls',
    'decorative brass trays',
    'artisan home decor India',
    'custom brass decor wholesale',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: BUSINESS_INFO.fullBusinessName,
    title: 'DECOR HANDICRAFT — Crafted Beyond Time.',
    description: BUSINESS_INFO.secondaryTagline,
    images: [{ url: '/images/editorial/hero-brass-vessel.webp', width: 864, height: 1152, alt: 'DECOR HANDICRAFT sculptural brass vessel' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DECOR HANDICRAFT — Crafted Beyond Time.',
    description: BUSINESS_INFO.secondaryTagline,
  },
  alternates: {
    canonical: '/',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: BUSINESS_INFO.fullBusinessName,
    alternateName: BUSINESS_INFO.brandName,
    url: BUSINESS_INFO.siteUrl,
    founder: {
      '@type': 'Person',
      name: BUSINESS_INFO.owner,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: BUSINESS_INFO.phoneRaw,
      contactType: 'sales and customer inquiries',
      areaServed: 'Worldwide',
      availableLanguage: ['English'],
    },
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'IN',
    },
  };

  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable} dark`}>
      <body className="min-h-screen bg-[#EAEDED] text-[#0F1111] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <StoreProvider>
          <CinematicPreloader />
          <SiteHeader />
          <SearchOverlay />
          <QuickViewModal />
          <main className="pb-safe-dock">{children}</main>
          <FloatingConcierge />
          <MobileBottomDock />
          <SiteFooter />
        </StoreProvider>
      </body>
    </html>
  );
}
