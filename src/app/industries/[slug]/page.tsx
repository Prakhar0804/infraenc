import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { siteConfig } from '@content/site.config';
import { Section, Eyebrow } from '@/components/ui/Section';
import { OpenAuditButton } from '@/components/modals/OpenAuditButton';

export function generateStaticParams() {
  return siteConfig.industries.map((ind) => ({ slug: ind.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = siteConfig.industries.find((i) => i.slug === slug);
  if (!industry) return {};
  return {
    title: industry.headline,
    description: industry.cardSummary,
    alternates: { canonical: `/industries/${industry.slug}` },
  };
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = siteConfig.industries.find((i) => i.slug === slug);

  if (!industry) {
    notFound();
  }

  const others = siteConfig.industries.filter((i) => i.slug !== industry.slug);

  return (
    <>
      <Section tone="soft" className="bg-cloud-grid">
        <Eyebrow>{industry.eyebrow}</Eyebrow>
        <h1 className="mt-2 max-w-2xl text-3xl font-bold tracking-[-0.02em] text-ink sm:text-[2.5rem]">
          {industry.headline}
        </h1>
        <p className="mt-3 max-w-[60ch] text-base text-ink-secondary">
          {industry.intro}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <OpenAuditButton>Request an audit</OpenAuditButton>
          <Link
            href="/contact"
            className="rounded-[8px] border border-border-strong bg-white px-5 py-3 text-sm font-medium text-ink hover:border-ink"
          >
            Book a free 15-minute call
          </Link>
        </div>
      </Section>

      <Section tone="white">
        <Eyebrow>Common Failure Patterns</Eyebrow>
        <h2 className="mt-1.5 text-2xl font-bold tracking-[-0.02em] text-ink">
          Where {industry.name.toLowerCase()} typically lose money or uptime
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {industry.commonGaps.map((gap) => (
            <div
              key={gap.area}
              className="rounded-[12px] border border-hairline bg-soft/60 p-5"
            >
              <h3 className="text-base font-semibold text-ink">{gap.area}</h3>
              <p className="mt-2 text-sm text-ink-secondary">{gap.detail}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="soft">
        <div className="grid grid-cols-1 gap-8 rounded-[12px] border border-hairline bg-white p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <Eyebrow>Audit Focus</Eyebrow>
            <h2 className="mt-1.5 text-xl font-bold text-ink">
              What we check first in your stack
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-ink-secondary">
              {industry.auditFocus.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="font-mono text-accent-text">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <OpenAuditButton>Request an audit</OpenAuditButton>
            <Link
              href="/sample-report"
              className="rounded-[8px] border border-border-strong bg-soft px-4 py-3 text-sm font-medium text-ink hover:bg-white"
            >
              See a sample report
            </Link>
          </div>
        </div>
      </Section>

      <Section tone="white" noBorder>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-5">
            {others.map((other) => (
              <Link
                key={other.slug}
                href={`/industries/${other.slug}`}
                className="font-mono text-xs font-medium text-accent-text hover:underline"
              >
                {other.name} →
              </Link>
            ))}
          </div>
          <Link
            href="/packages"
            className="font-mono text-xs text-ink-muted hover:text-ink"
          >
            Compare audit packages →
          </Link>
        </div>
      </Section>
    </>
  );
}

