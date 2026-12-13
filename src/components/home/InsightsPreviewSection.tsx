import Link from 'next/link';
import { getAllInsightPosts } from '@/lib/insights';
import { Eyebrow } from '@/components/ui/Section';

export function InsightsPreviewSection() {
  const posts = getAllInsightPosts().slice(0, 3);

  return (
    <div>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Eyebrow>Insights</Eyebrow>
          <h2 className="mt-1.5 text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
            Engineering field notes
          </h2>
        </div>
        <Link
          href="/insights"
          className="font-mono text-xs font-medium text-accent-text hover:underline"
        >
          All notes →
        </Link>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
        {posts.map((post, idx) => (
          <Link
            key={post.slug}
            href={`/insights/${post.slug}`}
            className="card-interactive group flex flex-col justify-between overflow-hidden rounded-[12px] border border-hairline bg-white"
          >
            <div>
              {/* Clean typographic cover (no stock photos) */}
              <div className="border-b border-hairline bg-navy px-5 py-4 text-white">
                <div className="flex items-center justify-between font-mono text-[10px] text-[#38BDF8]">
                  <span>NOTE 0{idx + 1}</span>
                  <span>{post.readingTime}</span>
                </div>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.06em] text-ink-on-dark-muted">
                  {post.tags.slice(0, 2).join(' · ')}
                </p>
              </div>

              <div className="p-5">
                <h3 className="text-base font-semibold leading-snug text-ink group-hover:text-accent-text">
                  {post.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-ink-secondary">
                  {post.description.split('.')[0]}.
                </p>
              </div>
            </div>

            <div className="px-5 pb-5 font-mono text-xs font-medium text-ink group-hover:text-accent-text">
              <span>Learn more </span>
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
