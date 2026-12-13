import Link from 'next/link';
import { getAllInsightPosts } from '@/lib/insights';
import { Band, Eyebrow } from '@/components/ui/Band';

const COVER_STYLES = [
  { bg: 'bg-dark text-white', tag: 'text-cyan', code: '01 · COST' },
  { bg: 'bg-cyan-tint text-dark', tag: 'text-cyan-ink', code: '02 · BACKUPS' },
  { bg: 'bg-amber-tint text-dark', tag: 'text-amber-ink', code: '03 · ALERTS' },
];

export function InsightsCoverGrid() {
  const posts = getAllInsightPosts().slice(0, 3);

  return (
    <Band tone="light" className="cv-auto">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <Eyebrow>Field Notes</Eyebrow>
          <h2 className="mt-2 font-heading text-[2rem] leading-[1.12] font-bold tracking-[-0.025em] text-dark sm:text-[2.75rem]">
            Cloud checklists
          </h2>
        </div>
        <Link
          href="/insights"
          className="font-mono text-xs font-semibold text-cyan-ink hover:underline"
        >
          All posts →
        </Link>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        {posts.map((post, i) => {
          const style = COVER_STYLES[i % COVER_STYLES.length];
          return (
            <Link
              key={post.slug}
              href={`/insights/${post.slug}`}
              className="bento-card group flex flex-col justify-between overflow-hidden rounded-[20px] border border-light-border bg-white"
            >
              <div className={`p-6 ${style.bg}`}>
                <p className={`font-mono text-[11px] uppercase tracking-[0.14em] ${style.tag}`}>
                  {style.code}
                </p>
                <p className="mt-4 font-heading text-xl leading-tight font-bold tracking-[-0.02em]">
                  {post.title}
                </p>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <p className="line-clamp-1 text-xs text-ink-secondary">
                  {post.description.split('.')[0]}.
                </p>
                <div className="mt-4 flex items-center justify-between font-mono text-xs font-semibold text-dark group-hover:text-cyan-ink">
                  <span>Read note</span>
                  <span aria-hidden="true" className="slide-x">
                    →
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </Band>
  );
}
