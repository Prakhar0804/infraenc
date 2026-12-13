import { siteConfig } from '@content/site.config';
import { Band, Eyebrow } from '@/components/ui/Band';
import { CountUpValue } from '@/components/ui/MotionPrimitives';

export function MetricsBand() {
  const items =
    siteConfig.features.showStats && siteConfig.extraStats.length > 0
      ? [...siteConfig.auditNumbers, ...siteConfig.extraStats]
      : siteConfig.auditNumbers;

  return (
    <Band tone="dark" className="border-y border-dark-border">
      <Eyebrow on="dark">Audit in Numbers</Eyebrow>
      <h2 className="mt-2 font-heading text-[2rem] leading-[1.12] font-bold tracking-[-0.025em] text-white sm:text-[2.75rem]">
        Fixed scope, clear timeline
      </h2>

      <div className="mt-10 grid grid-cols-1 divide-y divide-dark-border rounded-[22px] border border-dark-border bg-dark-card/55 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
        {items.map((item) => (
          <div key={item.label} className="p-7 sm:p-8">
            <p className="font-mono text-4xl font-bold tracking-[-0.03em] text-cyan sm:text-5xl">
              <CountUpValue value={item.value} />
            </p>
            <p className="mt-2.5 text-sm font-medium text-ink-on-dark-muted">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </Band>
  );
}
