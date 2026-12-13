import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '@content/site.config';
import {
  CostIllustration,
  BackupsIllustration,
  MonitoringIllustration,
  ReliabilityIllustration,
} from '@/components/illustrations/CloudIllustrations';

function getMiniIllustration(slug: string) {
  if (slug === 'cost') return <CostIllustration className="h-12 w-18 shrink-0" />;
  if (slug === 'backups') return <BackupsIllustration className="h-12 w-18 shrink-0" />;
  if (slug === 'monitoring') return <MonitoringIllustration className="h-12 w-18 shrink-0" />;
  return <ReliabilityIllustration className="h-12 w-18 shrink-0" />;
}

export function ServicesMegaMenu() {
  return (
    <div className="hidden border-t border-dark-border bg-dark shadow-2xl lg:block">
      <div className="mx-auto grid max-w-[1240px] grid-cols-12 gap-5 px-8 py-6 lg:px-12">
        <div className="col-span-9 grid grid-cols-2 gap-4">
          {siteConfig.auditAreas.map((area) => (
            <Link
              key={area.slug}
              href={`/services/${area.slug}`}
              className="group flex items-center gap-4 rounded-[16px] border border-dark-border bg-dark-card/70 p-4 transition-colors hover:border-cyan"
            >
              <div className="rounded-[12px] bg-tinted p-1.5">
                {getMiniIllustration(area.slug)}
              </div>
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-cyan">
                  {area.eyebrow}
                </p>
                <p className="mt-0.5 flex items-center gap-1 font-heading text-sm font-semibold text-white group-hover:text-cyan">
                  <span>{area.shortTitle} audit</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </p>
                <p className="mt-1 line-clamp-1 text-xs text-ink-on-dark-muted">
                  {area.bentoSummary}
                </p>
              </div>
            </Link>
          ))}
        </div>

        <div className="col-span-3 flex flex-col justify-between rounded-[16px] border border-cyan/40 bg-dark-card p-5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-cyan">
              Deliverable Preview
            </p>
            <p className="mt-2 font-heading text-base font-bold text-white">
              See a sample report
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-ink-on-dark-muted">
              Inspect the 5-part deliverable structure with illustrative severity findings.
            </p>
          </div>
          <div className="mt-4 flex flex-col gap-2">
            <Link
              href="/sample-report"
              className="inline-flex items-center justify-center rounded-[10px] bg-cyan px-4 py-2 text-xs font-semibold text-dark hover:bg-cyan-hover"
            >
              See a sample report
            </Link>
            <Link
              href="/services"
              className="text-center font-mono text-[11px] text-ink-on-dark-muted hover:text-white"
            >
              View all checks →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

