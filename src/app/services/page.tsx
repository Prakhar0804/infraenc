import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@content/site.config';
import { Section, Eyebrow } from '@/components/ui/Section';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'InfraEnc audits four areas of your AWS, Azure, or Google Cloud account: Cost, Backups, Monitoring, and Reliability.',
  alternates: { canonical: '/services' },
};

export default function ServicesPage() {
  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Cloud Infrastructure Audit',
    provider: { '@type': 'Organization', name: siteConfig.brand.name },
    areaServed: siteConfig.brand.markets,
    serviceType: 'Cloud Infrastructure Audit',
  };

  return (
    <>
      <Section className="bg-blueprint-grid">
        <Eyebrow>Audit Areas</Eyebrow>
        <h1 className="mt-2 max-w-2xl font-serif text-3xl font-medium tracking-[-0.02em] text-ink sm:text-[2.5rem]">
          Four focused checks across AWS, Azure, and Google Cloud
        </h1>
        <p className="mt-3 max-w-[58ch] text-base text-ink-secondary">
          Every engagement inspects cost, backups, alerts, and reliability using
          read-only permissions.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/request-audit"
            className="rounded-[5px] bg-accent px-5 py-2.5 text-sm font-medium text-white hover:bg-accent-hover"
          >
            Request an audit
          </Link>
          <Link
            href="/packages"
            className="rounded-[5px] border border-border-strong bg-elevated px-5 py-2.5 text-sm font-medium text-ink hover:bg-subtle"
          >
            Compare packages
          </Link>
        </div>
      </Section>

      <Section>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {siteConfig.auditAreas.map((area, idx) => (
            <article
              key={area.slug}
              className="flex flex-col justify-between rounded-[6px] border border-hairline bg-elevated p-6"
            >
              <div>
                <span className="font-mono text-xs text-accent">
                  0{idx + 1} · {area.shortTitle.toUpperCase()}
                </span>
                <h2 className="mt-2 font-serif text-2xl font-medium text-ink">
                  {area.title}
                </h2>
                <p className="mt-2 text-sm text-ink-secondary">{area.summary}</p>
                <ul className="mt-4 space-y-1.5 border-t border-hairline pt-4 text-sm text-ink">
                  {area.checks.slice(0, 3).map((check) => (
                    <li key={check} className="flex gap-2">
                      <span className="font-mono text-accent">—</span>
                      <span>{check}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-5 pt-2">
                <Link
                  href={`/services/${area.slug}`}
                  className="editorial-link font-mono text-xs text-ink"
                >
                  Inspect technical checks →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section noBorder>
        <div className="flex flex-col justify-between gap-4 rounded-[6px] border border-border-strong bg-elevated p-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-medium text-ink">
              {siteConfig.postAuditNote}
            </p>
            <p className="mt-1 text-xs text-ink-secondary">
              See{' '}
              <Link href="/packages" className="editorial-link text-ink">
                Packages
              </Link>{' '}
              for what is not included and{' '}
              <Link href="/security" className="editorial-link text-ink">
                Security
              </Link>{' '}
              for access rules.
            </p>
          </div>
          <Link
            href="/request-audit"
            className="shrink-0 rounded-[5px] bg-accent px-5 py-2.5 text-sm font-medium text-white hover:bg-accent-hover"
          >
            Request an audit
          </Link>
        </div>
      </Section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
    </>
  );
}
