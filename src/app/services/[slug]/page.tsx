import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { siteConfig } from '@content/site.config';
import { Band, Eyebrow } from '@/components/ui/Band';
import { TriggerAuditButton } from '@/components/modals/TriggerAuditButton';
import { ClosingDarkBand } from '@/components/home/ClosingDarkBand';
import {
  CostIllustration,
  BackupsIllustration,
  MonitoringIllustration,
  ReliabilityIllustration,
} from '@/components/illustrations/CloudIllustrations';

export function generateStaticParams() {
  return siteConfig.auditAreas.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const area = siteConfig.auditAreas.find((a) => a.slug === slug);
  if (!area) return {};
  return {
    title: area.title,
    description: area.summary,
    alternates: { canonical: `/services/${area.slug}` },
  };
}

function HeroIllustration({ slug }: { slug: string }) {
  if (slug === 'cost') return <CostIllustration className="h-48 w-full max-w-sm" />;
  if (slug === 'backups') return <BackupsIllustration className="h-48 w-full max-w-sm" />;
  if (slug === 'monitoring') return <MonitoringIllustration className="h-48 w-full max-w-sm" />;
  return <ReliabilityIllustration className="h-48 w-full max-w-sm" />;
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = siteConfig.auditAreas.find((a) => a.slug === slug);
  if (!area) notFound();

  const areaFormLabel =
    area.slug === 'cost' ? 'Cost review' : area.shortTitle;

  return (
    <>
      {/* Dark Split Hero w/ Bespoke Pillar Illustration */}
      <section className="bg-dark pt-28 pb-20 text-white sm:pt-32">
        <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-7">
            <Link
              href="/services"
              className="font-mono text-xs text-cyan hover:underline"
            >
              ← All audit areas
            </Link>
            <div className="mt-4">
              <Eyebrow on="dark">{area.eyebrow}</Eyebrow>
            </div>
            <h1 className="mt-2 font-heading text-4xl leading-[1.06] font-bold tracking-[-0.03em] text-white sm:text-5xl">
              {area.title}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-on-dark-muted">
              {area.problemStatement}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <TriggerAuditButton area={areaFormLabel}>
                Request an audit
              </TriggerAuditButton>
              <Link
                href="/sample-report"
                className="inline-flex items-center justify-center rounded-[12px] border border-dark-border bg-dark-card px-6 py-3.5 text-sm font-medium text-white hover:border-cyan"
              >
                See sample report
              </Link>
            </div>
          </div>

          <div className="flex justify-center rounded-[24px] border border-dark-border bg-dark-card p-8 lg:col-span-5">
            <HeroIllustration slug={area.slug} />
          </div>
        </div>
      </section>

      {/* Light: Checks & Deliverables */}
      <Band tone="light">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="rounded-[22px] border border-light-border bg-white p-7">
            <Eyebrow>Inspection Scope</Eyebrow>
            <h2 className="mt-2 font-heading text-2xl font-bold text-dark">
              What we check
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-ink-body">
              {area.checks.map((chk) => (
                <li key={chk} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-cyan-ink" />
                  <span>{chk}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[22px] border border-cyan-border bg-cyan-tint/60 p-7">
            <Eyebrow>Deliverables</Eyebrow>
            <h2 className="mt-2 font-heading text-2xl font-bold text-dark">
              What you receive
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-dark">
              {area.deliverables.map((del) => (
                <li key={del} className="flex items-start gap-2.5">
                  <span className="font-mono text-xs font-bold text-cyan-ink">
                    ✓
                  </span>
                  <span>{del}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Band>

      {/* Tinted: Typical Findings & Read-Only Command Snippet */}
      <Band tone="tinted">
        <Eyebrow>Common Findings</Eyebrow>
        <h2 className="mt-2 font-heading text-2xl font-bold text-dark sm:text-3xl">
          Typical gaps surfaced in {area.shortTitle.toLowerCase()} reviews
        </h2>

        <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3">
          {area.typicalFindings.map((tf) => (
            <div
              key={tf.area}
              className="rounded-[18px] border border-light-border bg-white p-6"
            >
              <p className="font-heading text-base font-bold text-dark">
                {tf.area}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                {tf.observation}
              </p>
              <p className="mt-3 border-t border-light-border pt-2.5 font-mono text-[11px] font-medium text-amber-ink">
                Impact: {tf.impact}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-[18px] border border-dark-border bg-dark p-5 text-white sm:p-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-cyan">
            {area.cliSnippet.label}
          </p>
          <pre className="mt-2 overflow-x-auto font-mono text-xs text-ink-on-dark-muted">
            <code>{area.cliSnippet.code}</code>
          </pre>
        </div>
      </Band>

      <ClosingDarkBand />
    </>
  );
}

