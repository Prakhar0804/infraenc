import type { Metadata } from 'next';
import Link from 'next/link';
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

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Read-only cloud infrastructure audit across Cost, Backups, Monitoring, and Reliability.',
  alternates: { canonical: '/services' },
};

function PillarSvg({ slug }: { slug: string }) {
  if (slug === 'cost') return <CostIllustration className="h-28 w-auto" />;
  if (slug === 'backups') return <BackupsIllustration className="h-28 w-auto" />;
  if (slug === 'monitoring') return <MonitoringIllustration className="h-28 w-auto" />;
  return <ReliabilityIllustration className="h-28 w-auto" />;
}

export default function ServicesPage() {
  return (
    <>
      {/* Illustration-led Tinted Hero */}
      <Band tone="tinted" className="border-b border-light-border">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Eyebrow>Audit Services</Eyebrow>
            <h1 className="mt-3 font-heading text-4xl leading-[1.06] font-bold tracking-[-0.03em] text-dark sm:text-5xl">
              Four cloud pillars reviewed under one fixed scope
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-secondary">
              Every engagement audits cost waste, backup restore readiness, alerting blind spots, and single points of failure with zero production writes.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <TriggerAuditButton>Request an audit</TriggerAuditButton>
              <Link
                href="/packages"
                className="inline-flex items-center justify-center rounded-[12px] border border-light-border bg-white px-6 py-3.5 text-sm font-semibold text-dark hover:border-dark"
              >
                View packages →
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            {siteConfig.auditAreas.map((area, i) => (
              <Link
                key={area.slug}
                href={`/services/${area.slug}`}
                className={`bento-card rounded-[20px] border p-4 ${
                  i === 0
                    ? 'border-dark bg-dark text-white'
                    : 'border-light-border bg-white text-dark'
                }`}
              >
                <div className="flex justify-center">
                  <PillarSvg slug={area.slug} />
                </div>
                <p className="mt-3 text-center font-heading text-sm font-bold">
                  {area.shortTitle}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </Band>

      {/* Light Breakdown Rows */}
      <Band tone="light">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {siteConfig.auditAreas.map((area) => (
            <div
              key={area.slug}
              className="flex flex-col justify-between rounded-[22px] border border-light-border bg-white p-7 shadow-xs"
            >
              <div>
                <Eyebrow>{area.eyebrow}</Eyebrow>
                <h2 className="mt-2 font-heading text-2xl font-bold text-dark">
                  {area.title}
                </h2>
                <p className="mt-2 text-sm text-ink-secondary">{area.summary}</p>
                <ul className="mt-5 space-y-2 border-t border-light-border pt-4 text-sm text-ink-body">
                  {area.checks.slice(0, 3).map((chk) => (
                    <li key={chk} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-ink" />
                      <span>{chk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-2">
                <Link
                  href={`/services/${area.slug}`}
                  className="font-mono text-xs font-semibold text-cyan-ink hover:underline"
                >
                  Inspect {area.shortTitle} checks ↗
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Band>

      <ClosingDarkBand />
    </>
  );
}

