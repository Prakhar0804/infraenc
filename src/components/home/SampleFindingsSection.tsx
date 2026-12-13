import Link from 'next/link';
import { siteConfig } from '@content/site.config';
import { Eyebrow } from '@/components/ui/Section';

export function SampleFindingsSection() {
  if (siteConfig.features.showCaseStudies && siteConfig.caseStudies.length > 0) {
    return (
      <div>
        <Eyebrow>Case Studies</Eyebrow>
        <h2 className="mt-1.5 text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
          Recent audit outcomes
        </h2>
        <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
          {siteConfig.caseStudies.map((cs) => (
            <Link
              key={cs.slug}
              href={`/case-studies/${cs.slug}`}
              className="card-interactive group rounded-[12px] border border-hairline bg-white p-6"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-accent-text">
                {cs.industry}
              </span>
              <h3 className="mt-2 text-lg font-semibold text-ink">{cs.title}</h3>
              <p className="mt-2 text-sm text-ink-secondary">{cs.summary}</p>
            </Link>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Eyebrow>Sample Findings</Eyebrow>
          <h2 className="mt-1.5 text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
            What a typical audit uncovers
          </h2>
        </div>
        <span className="rounded-full border border-accent-border bg-accent-tint px-3 py-1 font-mono text-[11px] font-medium text-accent-text">
          Illustrative example, fictional data
        </span>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
        {siteConfig.sampleFindingsCards.map((card) => (
          <Link
            key={card.id}
            href="/sample-report"
            className="card-interactive group flex flex-col justify-between rounded-[12px] border border-hairline bg-white p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                <span className="font-medium uppercase tracking-[0.06em] text-accent-text">
                  {card.pillar}
                </span>
                <span className="text-ink-muted">{card.id}</span>
              </div>
              <h3 className="mt-2 text-lg font-semibold text-ink">
                {card.title}
              </h3>
              <p className="mt-1.5 text-xs text-ink-secondary">{card.summary}</p>

              <div className="mt-4 grid grid-cols-3 gap-2 border-t border-hairline pt-4">
                {card.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="rounded-[8px] border border-hairline bg-soft px-2.5 py-2"
                  >
                    <p className="font-mono text-[10px] text-ink-muted">
                      {m.label}
                    </p>
                    <p className="mt-0.5 font-mono text-xs font-semibold text-ink">
                      {m.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 flex items-center gap-1.5 font-mono text-xs font-medium text-ink group-hover:text-accent-text">
              <span>Sample report</span>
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
