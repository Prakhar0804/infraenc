import type { Metadata } from 'next';
import Link from 'next/link';
import { getAllInsightPosts, getAllInsightTags } from '@/lib/insights';
import { Section, Eyebrow } from '@/components/ui/Section';

export const metadata: Metadata = {
  title: 'Insights',
  description:
    'Practical notes on cloud cost hygiene, backup restore testing, monitoring, and infrastructure reliability for small software teams.',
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
      <Section>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Eyebrow>Technical Notes</Eyebrow>
            <h1 className="mt-2 font-serif text-3xl font-medium tracking-[-0.02em] text-ink sm:text-[2.6rem]">
              Insights
            </h1>
            <p className="mt-3 max-w-[60ch] text-base text-ink-secondary">
              Short, practical engineering guides on cloud spend, backups, alerting,
              and reliability—without hype or made-up benchmarks.
            </p>
          </div>
          <Link
            href="/insights/rss.xml"
            className="editorial-link font-mono text-xs text-ink-muted"
          >
            RSS Feed (.xml)
          </Link>
        </div>

        {tags.length > 0 && (
          <div className="mt-7 flex flex-wrap items-center gap-2 border-t border-hairline pt-5">
            <span className="mr-1 font-mono text-xs uppercase tracking-[0.06em] text-ink-muted">
              Filter:
            </span>
            <Link
              href="/insights"
              className={`rounded-[4px] border px-3 py-1 font-mono text-xs transition-colors ${
                !tag
                  ? 'border-accent bg-accent-tint font-medium text-accent'
                  : 'border-hairline bg-elevated text-ink-secondary hover:border-border-strong'
              }`}
            >
              All ({allPosts.length})
            </Link>
            {tags.map((t) => (
              <Link
                key={t}
                href={`/insights?tag=${encodeURIComponent(t)}`}
                className={`rounded-[4px] border px-3 py-1 font-mono text-xs transition-colors ${
                  tag === t
                    ? 'border-accent bg-accent-tint font-medium text-accent'
                    : 'border-hairline bg-elevated text-ink-secondary hover:border-border-strong'
                }`}
              >
                {t}
              </Link>
            ))}
          </div>
        )}
      </Section>

      <Section noBorder>
        {filteredPosts.length === 0 ? (
          <p className="text-sm text-ink-secondary">
            No articles matched that tag.{' '}
            <Link href="/insights" className="editorial-link text-ink">
              View all posts
            </Link>
            .
          </p>
        ) : (
          <div className="divide-y divide-hairline border-t border-b border-hairline">
            {filteredPosts.map((post) => (
              <article
                key={post.slug}
                className="grid grid-cols-1 gap-4 py-7 sm:grid-cols-12 sm:items-baseline"
              >
                <div className="font-mono text-xs text-ink-muted sm:col-span-3">
                  <time dateTime={post.publishedAt}>{post.publishedAt}</time>
                  <p className="mt-1">{post.readingTime}</p>
                </div>
                <div className="sm:col-span-9">
                  <h2 className="font-serif text-2xl font-medium text-ink">
                    <Link
                      href={`/insights/${post.slug}`}
                      className="transition-colors hover:text-accent"
                    >
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-ink-secondary">
                    {post.description}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    {post.tags.map((t) => (
                      <span
                        key={t}
                        className="rounded-[4px] border border-hairline bg-subtle/60 px-2 py-0.5 font-mono text-[11px] text-ink-secondary"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </Section>
    </>
  );
}

