import Link from 'next/link';
import { siteConfig } from '@content/site.config';
import { Eyebrow } from '@/components/ui/Section';

export function WhoWeServeSection() {
  return (
    <div>
      <div>
        <Eyebrow>Who We Serve</Eyebrow>
        <h2 className="mt-1.5 text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
          Built for teams without DevOps
        </h2>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
        {siteConfig.industries.map((ind) => (
          <Link
            key={ind.slug}
            href={`/industries/${ind.slug}`}
            className="card-interactive group flex flex-col justify-between rounded-[12px] border border-hairline bg-soft/60 p-6"
          >
            <div>
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-accent-text">
                {ind.eyebrow}
              </span>
              <h3 className="mt-2 text-lg font-semibold text-ink">
                {ind.name}
              </h3>
              <p className="mt-2 text-sm text-ink-secondary">
                {ind.cardSummary}
              </p>
            </div>
            <div className="mt-5 flex items-center gap-1.5 font-mono text-xs font-medium text-ink group-hover:text-accent-text">
              <span>Explore</span>
              <span aria-hidden="true" className="arrow-slide-x">
                →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
