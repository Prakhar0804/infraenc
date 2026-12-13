import { siteConfig } from '@content/site.config';
import { Eyebrow } from '@/components/ui/Section';

export function AuditNumbersBand() {
  const items =
    siteConfig.features.showStats && siteConfig.extraStats.length > 0
      ? [...siteConfig.auditNumbers, ...siteConfig.extraStats]
      : siteConfig.auditNumbers;

  return (
    <div>
      <Eyebrow dark>The Audit in Numbers</Eyebrow>
      <h2 className="mt-1.5 text-2xl font-bold tracking-[-0.02em] text-white sm:text-3xl">
        Clear scope, predictable timeline
      </h2>

      <div className="mt-8 grid grid-cols-2 gap-6 lg:grid-cols-4">
        {items.map((stat) => (
          <div
            key={stat.label}
            className="rounded-[12px] border border-border-dark bg-navy-surface p-6"
          >
            <p className="font-heading text-3xl font-bold tracking-[-0.02em] text-[#38BDF8] tabular-nums sm:text-4xl">
              {stat.value}
            </p>
            <p className="mt-2 text-sm text-ink-on-dark-muted">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

