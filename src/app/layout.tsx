import type { Metadata } from 'next';
import Script from 'next/script';
import localFont from 'next/font/local';
import { siteConfig } from '@content/site.config';
import { EnquiryProvider } from '@/components/modals/EnquiryContext';
import { AnnouncementBar } from '@/components/layout/AnnouncementBar';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { FloatingActions } from '@/components/layout/FloatingActions';
import './globals.css';

const plusJakarta = localFont({
  src: './fonts/PlusJakartaSans-Variable.woff2',
  weight: '500 700',
  style: 'normal',
  variable: '--font-jakarta',
  display: 'swap',
});

const inter = localFont({
  src: './fonts/Inter-Variable.woff2',
  weight: '400 600',
  style: 'normal',
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = localFont({
  src: './fonts/JetBrainsMono-Variable.woff2',
  weight: '400 500',
  style: 'normal',
  variable: '--font-jetbrains-mono',
  display: 'swap',
  preload: false,
});

const siteUrl = siteConfig.brand.domain;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteConfig.brand.name} — Read-Only Cloud Infrastructure Audits`,
    template: `%s · ${siteConfig.brand.name}`,
  },
  description: siteConfig.brand.description,
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    siteName: siteConfig.brand.name,
    title: `${siteConfig.brand.name} — Read-Only Cloud Infrastructure Audits`,
    description: siteConfig.brand.description,
    images: ['/api/og?title=Read-only%20cloud%20infrastructure%20audits'],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.brand.name} — Read-Only Cloud Infrastructure Audits`,
    description: siteConfig.brand.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const analyticsEnabled = siteConfig.features.enableAnalytics;
  const provider = process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER;
  const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  const plausibleSrc = process.env.NEXT_PUBLIC_PLAUSIBLE_SRC;
  const umamiId = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;
  const umamiSrc = process.env.NEXT_PUBLIC_UMAMI_SRC;

  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.brand.name,
    url: siteUrl,
    email: siteConfig.brand.contactEmail || undefined,
    description: siteConfig.brand.description,
    areaServed: siteConfig.brand.markets,
  };

  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-white text-ink-body antialiased">
        <EnquiryProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[8px] focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
          >
            Skip to main content
          </a>

          <AnnouncementBar />
          <SiteHeader />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
          <FloatingActions />
        </EnquiryProvider>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />

        {analyticsEnabled && provider === 'plausible' && plausibleDomain && plausibleSrc && (
          <Script
            defer
            data-domain={plausibleDomain}
            src={plausibleSrc}
            strategy="afterInteractive"
          />
        )}

        {analyticsEnabled && provider === 'umami' && umamiId && umamiSrc && (
          <Script
            defer
            data-website-id={umamiId}
            src={umamiSrc}
            strategy="afterInteractive"
          />
        )}
      </body>
    </html>
  );
}
