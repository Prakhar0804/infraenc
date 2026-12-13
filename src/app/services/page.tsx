import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@content/site.config';
import { Section, Eyebrow } from '@/components/ui/Section';
import { OpenAuditButton } from '@/components/modals/OpenAuditButton';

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
      <Section tone="soft" className="bg-cloud-grid">
        <Eyebrow>Audit Areas</Eyebrow>
        <h1 className="mt-2 max-w-2xl text-3xl font-bold tracking-[-0.02em] text-ink sm:text-[2.5rem]">
          Four focused checks across AWS, Azure, and Google Cloud
        </h1>
        <p className="mt-3 max-w-[58ch] text-base text-ink-secondary">
          Every engagement inspects cost, backups, alerts, and reliability using
          read-only permissions.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <OpenAuditButton>Request an audit</OpenAuditButton>
          <Link
            href="/packages"
            className="rounded-[8px] border border-border-strong bg-white px-5 py-3 text-sm font-medium text-ink hover:border-ink"
          >
            Compare packages
          </Link>
        </div>
      </Section>

      <Section tone="white">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {siteConfig.auditAreas.map((area, idx) => (
            <article
              key={area.slug}
              className="card-interactive group flex flex-col justify-between rounded-[12px] border border-hairline bg-soft/40 p-6"
            >
              <div>
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="font-medium uppercase tracking-[0.06em] text-accent-text">
                    {area.eyebrow}
                  </span>
                  <span className="text-ink-muted">0{idx + 1}</span>
                </div>
                <h2 className="mt-2 text-2xl font-bold text-ink">{area.title}</h2>
                <p className="mt-2 text-sm text-ink-secondary">{area.summary}</p>
                <ul className="mt-4 space-y-1.5 border-t border-hairline pt-4 text-sm text-ink">
                  {area.checks.slice(0, 3).map((check) => (
                    <li key={check} className="flex gap-2">
                      <span className="font-mono text-accent-text">—</span>
                      <span>{check}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-5 pt-2">
                <Link
                  href={`/services/${area.slug}`}
                  className="inline-flex items-center gap-1 font-mono text-xs font-medium text-accent-text"
                >
                  <span>Inspect technical checks</span>
                  <span className="arrow-slide">↗</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="soft" noBorder>
        <div className="flex flex-col justify-between gap-4 rounded-[12px] border border-hairline bg-white p-6 shadow-sm sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold text-ink">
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
          <OpenAuditButton className="shrink-0 rounded-[8px] bg-accent px-5 py-2.5 text-sm font-medium text-white hover:bg-accent-hover">
            Request an audit
          </OpenAuditButton>
        </div>
      </Section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
    </>
  );
}
