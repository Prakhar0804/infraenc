import type { Metadata } from 'next';
import { getAllInsightPosts } from '@/lib/insights';
import { Band, Eyebrow } from '@/components/ui/Band';
import { InsightsFilterGrid } from '@/components/insights/InsightsFilterGrid';
import { ClosingDarkBand } from '@/components/home/ClosingDarkBand';

export const metadata: Metadata = {
  title: 'Insights',
  description:
    'Practical infrastructure checklists covering cloud waste, backup restores, and monitoring alerts.',
  alternates: { canonical: '/insights' },
};

export default function InsightsPage() {
  const posts = getAllInsightPosts();

  return (
    <>
      <Band tone="tinted">
        <div className="max-w-3xl">
          <Eyebrow>Field Notes & Checklists</Eyebrow>
          <h1 className="mt-3 font-heading text-4xl leading-[1.06] font-bold tracking-[-0.03em] text-dark sm:text-5xl">
            Engineering checklists from cloud reviews
          </h1>
          <p className="mt-4 text-base text-ink-secondary">
            Actionable guides for spotting idle spend, untested backups, and missing alerts.
          </p>
        </div>

        <div className="mt-10">
          <InsightsFilterGrid posts={posts} />
        </div>
      </Band>

      <ClosingDarkBand />
    </>
  );
}

