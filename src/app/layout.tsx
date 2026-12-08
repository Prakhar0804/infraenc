import type { Metadata } from 'next';
import Script from 'next/script';
import localFont from 'next/font/local';
import { siteConfig } from '@content/site.config';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import './globals.css';

const newsreader = localFont({
  src: [
    {
      path: './fonts/Newsreader-Variable.woff2',
      weight: '400 500',
      style: 'normal',
    },
    {
      path: './fonts/Newsreader-Italic-Variable.woff2',
      weight: '400 500',
      style: 'italic',
    },
  ],
  variable: '--font-newsreader',
  display: 'swap',
});

const interTight = localFont({
  src: './fonts/InterTight-Variable.woff2',
  weight: '400 600',
  style: 'normal',
  variable: '--font-inter-tight',
  display: 'swap',
});

const jetbrainsMono = localFont({
  src: './fonts/JetBrainsMono-Variable.woff2',
  weight: '400 500',
  style: 'normal',
  variable: '--font-jetbrains-mono',
  display: 'swap',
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
    email: siteConfig.brand.contactEmail,
    description: siteConfig.brand.description,
    areaServed: siteConfig.brand.markets,
  };

  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${interTight.variable} ${jetbrainsMono.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-paper text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[4px] focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>

        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />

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

