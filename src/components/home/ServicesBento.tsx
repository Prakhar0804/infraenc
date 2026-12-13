import Link from 'next/link';
import { siteConfig } from '@content/site.config';
import { Eyebrow } from '@/components/ui/Section';

export function ServicesBento() {
  const spans = [
    'md:col-span-7', // Large card 1
    'md:col-span-5', // Small card 1 (or pair)
    'md:col-span-5', // Small card 2
    'md:col-span-7', // Large card 2
  ];

  return (
    <div>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Eyebrow>Audit Areas</Eyebrow>
          <h2 className="mt-1.5 text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
            Four focused checks
          </h2>
        </div>
        <Link
          href="/services"
          className="font-mono text-xs font-medium text-accent-text hover:underline"
        >
          All checks →
        </Link>
      </div>

      {/* 2 large + 2 small asymmetric Bento Grid */}
      <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-12">
        {siteConfig.auditAreas.map((area, idx) => {
          const isLarge = idx === 0 || idx === 3;
          return (
            <Link
              key={area.slug}
              href={`/services/${area.slug}`}
              className={`card-interactive group flex flex-col justify-between rounded-[12px] border border-hairline bg-white p-6 ${
                spans[idx]
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-accent-text">
                    {area.eyebrow}
                  </span>
                  <span className="font-mono text-xs text-ink-muted">
                    0{idx + 1}
                  </span>
                </div>
                <h3
                  className={`mt-2.5 font-semibold tracking-[-0.015em] text-ink ${
                    isLarge ? 'text-xl sm:text-2xl' : 'text-lg sm:text-xl'
                  }`}
                >
                  {area.shortTitle}
                </h3>
                <p className="mt-2 text-sm text-ink-secondary">
                  {area.bentoSummary}
                </p>
              </div>

              <div className="mt-5 flex items-center gap-1.5 font-mono text-xs font-medium text-ink group-hover:text-accent-text">
                <span>Explore</span>
                <span aria-hidden="true" className="arrow-slide">
                  ↗
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
