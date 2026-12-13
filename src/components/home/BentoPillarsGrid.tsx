import Link from 'next/link';
import { siteConfig } from '@content/site.config';
import { Band, Eyebrow } from '@/components/ui/Band';
import {
  CostIllustration,
  BackupsIllustration,
  MonitoringIllustration,
  ReliabilityIllustration,
} from '@/components/illustrations/CloudIllustrations';

const TILE_META: Record<
  string,
  {
    span: string;
    card: string;
    eyebrowOn: 'dark' | 'light' | 'amber';
    title: string;
    text: string;
    link: string;
    checkBg: string;
    line: string;
    checks: string[];
  }
> = {
  cost: {
    span: 'lg:col-span-7',
    card: 'border-dark-border bg-dark text-white',
    eyebrowOn: 'dark',
    title: 'text-white',
    text: 'text-ink-on-dark-muted',
    link: 'text-cyan',
    checkBg: 'border-dark-border bg-dark-card/80 text-ink-on-dark-muted',
    line: 'Idle servers, unused disks, and missed plans.',
    checks: ['Idle compute', 'Orphaned disks'],
  },
  backups: {
    span: 'lg:col-span-5',
    card: 'border-light-border bg-white text-ink',
    eyebrowOn: 'light',
    title: 'text-dark',
    text: 'text-ink-secondary',
    link: 'text-cyan-ink',
    checkBg: 'border-light-border bg-tinted text-ink-body',
    line: 'Snapshot schedules, retention, and restores.',
    checks: ['Retention', 'Restore test'],
  },
  monitoring: {
    span: 'lg:col-span-5',
    card: 'border-cyan-border bg-cyan-tint text-dark',
    eyebrowOn: 'light',
    title: 'text-dark',
    text: 'text-ink-body',
    link: 'text-cyan-ink',
    checkBg: 'border-cyan-border bg-white/85 text-dark',
    line: 'Missing disk, memory, and queue alerts.',
    checks: ['Disk alerts', '5xx & DLQs'],
  },
  reliability: {
    span: 'lg:col-span-7',
    card: 'border-amber-border bg-amber-tint text-dark',
    eyebrowOn: 'amber',
    title: 'text-dark',
    text: 'text-ink-body',
    link: 'text-amber-ink',
    checkBg: 'border-amber-border bg-white/85 text-dark',
    line: 'Single-AZ DBs and shallow health checks.',
    checks: ['Failover gaps', 'Health probes'],
  },
};

function renderTileSvg(slug: string) {
  if (slug === 'cost') return <CostIllustration className="h-36 w-auto max-w-[230px]" />;
  if (slug === 'backups') return <BackupsIllustration className="h-32 w-auto max-w-[200px]" />;
  if (slug === 'monitoring') return <MonitoringIllustration className="h-32 w-auto max-w-[200px]" />;
  return <ReliabilityIllustration className="h-36 w-auto max-w-[230px]" />;
}

export function BentoPillarsGrid() {
  return (
    <Band tone="light">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <Eyebrow>Audit Areas</Eyebrow>
          <h2 className="mt-2 font-heading text-[2rem] leading-[1.12] font-bold tracking-[-0.025em] text-dark sm:text-[2.75rem]">
            Four audit pillars
          </h2>
        </div>
        <Link
          href="/services"
          className="font-mono text-xs font-medium text-cyan-ink hover:underline"
        >
          All checks →
        </Link>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {siteConfig.auditAreas.map((area) => {
          const meta = TILE_META[area.slug] || TILE_META.backups;
          return (
            <div key={area.slug} className={meta.span}>
              <Link
                href={`/services/${area.slug}`}
                className={`bento-card group flex h-full flex-col justify-between rounded-[22px] border p-6 sm:p-8 ${meta.card}`}
              >
                <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
                  <div className="max-w-sm">
                    <Eyebrow on={meta.eyebrowOn}>{area.eyebrow}</Eyebrow>
                    <h3 className={`mt-2 font-heading text-2xl font-bold ${meta.title}`}>
                      {area.shortTitle}
                    </h3>
                    <p className={`mt-2 text-sm leading-relaxed ${meta.text}`}>
                      {meta.line}
                    </p>
                  </div>
                  <div className="shrink-0 self-center sm:self-start">
                    {renderTileSvg(area.slug)}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4">
                  <div className="flex flex-wrap gap-2">
                    {meta.checks.map((item) => (
                      <span
                        key={item}
                        className={`rounded-full border px-3 py-1 font-mono text-[11px] ${meta.checkBg}`}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  <span className={`inline-flex items-center gap-1 font-mono text-xs font-semibold ${meta.link}`}>
                    <span>Explore</span>
                    <span aria-hidden="true" className="slide-arrow">
                      ↗
                    </span>
                  </span>
                </div>
              </Link>
            </div>
          );
        })}
      </div>
    </Band>
  );
}
