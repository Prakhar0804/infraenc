import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@content/site.config';
import { Section, Eyebrow } from '@/components/ui/Section';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'InfraEnc audits four core areas of your AWS, Azure, or Google Cloud infrastructure: Cost, Backups & recovery, Monitoring & alerts, and Reliability.',
  alternates: { canonical: '/services' },
};

export default function ServicesPage() {
  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Cloud Infrastructure Audit',
    provider: {
      '@type': 'Organization',
      name: siteConfig.brand.name,
    },
    areaServed: siteConfig.brand.markets,
    serviceType: 'Cloud Infrastructure Audit',
  };

  return (
    <>
      <Section>
        <Eyebrow>Audit Scope</Eyebrow>
        <h1 className="mt-2 max-w-3xl font-serif text-3xl font-medium tracking-[-0.02em] text-ink sm:text-[2.6rem]">
          Four focused infrastructure checks, delivered as one prioritised report
        </h1>
        <p className="mt-4 max-w-[62ch] text-base leading-relaxed text-ink-secondary">
          We inspect AWS, Azure, and Google Cloud accounts using read-only permissions.
          Every audit covers the four operational pillars below—without upselling managed
          DevOps retainers or claiming cybersecurity certifications.
        </p>
      </Section>

      <Section>
        <div className="divide-y divide-hairline border-t border-b border-hairline">
          {siteConfig.auditAreas.map((area, idx) => (
            <article
              key={area.slug}
              className="grid grid-cols-1 gap-8 py-10 lg:grid-cols-12"
            >
              <div className="lg:col-span-5">
                <span className="font-mono text-xs text-accent">
                  PILLAR 0{idx + 1}
                </span>
                <h2 className="mt-2 font-serif text-2xl font-medium text-ink">
                  {area.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  {area.problemStatement}
                </p>
                <div className="mt-5">
                  <Link
                    href={`/services/${area.slug}`}
                    className="editorial-link font-mono text-xs font-medium text-ink"
                  >
                    View full {area.shortTitle.toLowerCase()} audit details →
                  </Link>
                </div>
              </div>

              <div className="rounded-[6px] border border-hairline bg-elevated p-6 lg:col-span-7">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted">
                  What we check
                </p>
                <ul className="mt-4 space-y-2.5 text-sm text-ink">
                  {area.checks.map((check) => (
                    <li key={check} className="flex gap-2.5">
                      <span className="font-mono text-accent">—</span>
                      <span>{check}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section noBorder>
        <div className="grid grid-cols-1 gap-8 rounded-[6px] border border-hairline bg-subtle/60 p-7 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <Eyebrow>Explicit Exclusions</Eyebrow>
            <h2 className="mt-2 font-serif text-xl font-medium text-ink">
              What this service does not cover
            </h2>
            <p className="mt-2 text-sm text-ink-secondary">
              {siteConfig.notIncluded.join(' · ')}.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <Link
              href="/packages"
              className="rounded-[5px] border border-border-strong bg-paper px-4 py-2.5 text-sm font-medium text-ink hover:bg-subtle"
            >
              Compare packages
            </Link>
            <Link
              href="/request-audit"
              className="rounded-[5px] bg-accent px-4 py-2.5 text-sm font-medium text-white hover:bg-accent-hover"
            >
              Request an audit
            </Link>
          </div>
        </div>
      </Section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
    </>
  );
}

