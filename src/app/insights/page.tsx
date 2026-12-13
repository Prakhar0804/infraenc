import type { Metadata } from 'next';
import Link from 'next/link';
import { getAllInsightPosts, getAllInsightTags } from '@/lib/insights';
import { Section, Eyebrow } from '@/components/ui/Section';

export const metadata: Metadata = {
  title: 'Insights',
  description:
    'Practical engineering notes on cloud spend, backup testing, monitoring, and reliability.',
  alternates: { canonical: '/insights' },
};

export default async function InsightsPage({
  searchParams,
}: {
  searchParams: Promise<{ tag?: string }>;
}) {
  const { tag } = await searchParams;
  const allPosts = getAllInsightPosts();
  const tags = getAllInsightTags();

  const filteredPosts = tag
    ? allPosts.filter((post) => post.tags.includes(tag))
    : allPosts;

  return (
    <>
      <Section tone="soft" className="bg-cloud-grid">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Eyebrow>Field Notes</Eyebrow>
            <h1 className="mt-2 text-3xl font-bold tracking-[-0.02em] text-ink sm:text-[2.5rem]">
              Insights
            </h1>
            <p className="mt-2 text-base text-ink-secondary">
              Practical checks on cloud waste, backups, and reliability.
            </p>
          </div>
          <Link
            href="/insights/rss.xml"
            className="editorial-link font-mono text-xs text-ink-muted"
          >
            RSS
          </Link>
        </div>

        {tags.length > 0 && (
          <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-hairline pt-4">
            <Link
              href="/insights"
              className={`rounded-full border px-3 py-1 font-mono text-xs transition-colors ${
                !tag
                  ? 'border-accent bg-accent-tint font-medium text-accent-text'
                  : 'border-hairline bg-white text-ink-secondary hover:border-border-strong'
              }`}
            >
              All ({allPosts.length})
            </Link>
            {tags.map((t) => (
              <Link
                key={t}
                href={`/insights?tag=${encodeURIComponent(t)}`}
                className={`rounded-full border px-3 py-1 font-mono text-xs transition-colors ${
                  tag === t
                    ? 'border-accent bg-accent-tint font-medium text-accent-text'
                    : 'border-hairline bg-white text-ink-secondary hover:border-border-strong'
                }`}
              >
                {t}
              </Link>
            ))}
          </div>
        )}
      </Section>

      <Section tone="white" noBorder>
        {filteredPosts.length === 0 ? (
          <p className="text-sm text-ink-secondary">
            No posts under that tag.{' '}
            <Link href="/insights" className="editorial-link text-ink">
              Show all
            </Link>
            .
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {filteredPosts.map((post, idx) => (
              <Link
                key={post.slug}
                href={`/insights/${post.slug}`}
                className="card-interactive group flex flex-col justify-between overflow-hidden rounded-[12px] border border-hairline bg-white"
              >
                <div>
                  <div className="border-b border-hairline bg-navy px-5 py-4 text-white">
                    <div className="flex items-center justify-between font-mono text-[10px] text-[#38BDF8]">
                      <span>NOTE 0{idx + 1}</span>
                      <span>{post.readingTime}</span>
                    </div>
                    <p className="mt-2 font-mono text-[11px] text-ink-on-dark-muted">
                      {post.publishedAt}
                    </p>
                  </div>
                  <div className="p-5">
                    <h2 className="text-base font-semibold leading-snug text-ink group-hover:text-accent-text">
                      {post.title}
                    </h2>
                    <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                      {post.description}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-5 font-mono text-xs font-medium text-ink group-hover:text-accent-text">
                  <span>Learn more </span>
                  <span className="arrow-slide-x">→</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </Section>
    </>
  );
}
