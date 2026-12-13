import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { siteConfig } from '@content/site.config';
import { Band, Eyebrow } from '@/components/ui/Band';
import { TriggerAuditButton } from '@/components/modals/TriggerAuditButton';
import { ClosingDarkBand } from '@/components/home/ClosingDarkBand';

export function generateStaticParams() {
  return siteConfig.industries.map((ind) => ({ slug: ind.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const ind = siteConfig.industries.find((i) => i.slug === slug);
  if (!ind) return {};
  return {
    title: `${ind.name} Audits`,
    description: ind.cardSummary,
    alternates: { canonical: `/industries/${ind.slug}` },
  };
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const ind = siteConfig.industries.find((i) => i.slug === slug);
  if (!ind) notFound();

  return (
    <>
      {/* Dark Industry Hero */}
      <section className="bg-dark pt-28 pb-20 text-white sm:pt-32">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <Eyebrow on="dark">{ind.eyebrow} Sector</Eyebrow>
            <h1 className="mt-3 font-heading text-4xl leading-[1.06] font-bold tracking-[-0.03em] text-white sm:text-5xl">
              {ind.headline}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-on-dark-muted">
              {ind.intro}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <TriggerAuditButton>Request an audit</TriggerAuditButton>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-[12px] border border-dark-border bg-dark-card px-6 py-3.5 text-sm font-medium text-white hover:border-cyan"
              >
                Book a free 15-minute call
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Light: 3 Failure Patterns */}
      <Band tone="light">
        <Eyebrow>Failure Patterns</Eyebrow>
        <h2 className="mt-2 font-heading text-2xl font-bold text-dark sm:text-3xl">
          Where {ind.shortTitle} setups commonly waste budget or risk downtime
        </h2>
        <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
          {ind.commonGaps.map((gap, i) => (
            <div
              key={gap.area}
              className="rounded-[20px] border border-light-border bg-white p-6"
            >
              <span className="font-mono text-xs font-bold text-cyan-ink">
                0{i + 1}
              </span>
              <h3 className="mt-2 font-heading text-lg font-bold text-dark">
                {gap.area}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                {gap.detail}
              </p>
            </div>
          ))}
        </div>
      </Band>

      {/* Tinted: Audit Focus Checklist */}
      <Band tone="tinted">
        <div className="rounded-[22px] border border-light-border bg-white p-7 sm:p-10">
          <Eyebrow>Checklist Included</Eyebrow>
          <h2 className="mt-2 font-heading text-2xl font-bold text-dark">
            What we inspect in {ind.shortTitle} accounts
          </h2>
          <ul className="mt-5 space-y-3 text-sm text-ink-body">
            {ind.auditFocus.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-cyan-ink" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </Band>

      <ClosingDarkBand />
    </>
  );
}

