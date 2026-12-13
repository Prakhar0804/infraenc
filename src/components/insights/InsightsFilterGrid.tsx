'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { InsightPostMeta } from '@/lib/insights';

const COVER_THEME = [
  'bg-dark text-white',
  'bg-cyan-tint text-dark',
  'bg-amber-tint text-dark',
];

export function InsightsFilterGrid({ posts }: { posts: InsightPostMeta[] }) {
  const allTags = Array.from(
    new Set(posts.flatMap((p) => p.tags.map((t) => t.toLowerCase())))
  ).slice(0, 6);

  const [activeTag, setActiveTag] = useState<string>('all');

  const filtered =
    activeTag === 'all'
      ? posts
      : posts.filter((p) =>
          p.tags.some((t) => t.toLowerCase() === activeTag)
        );

  return (
    <div>
      {/* Filter Chips */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setActiveTag('all')}
          className={`rounded-full px-4 py-2 font-mono text-xs font-medium uppercase tracking-[0.08em] transition-colors ${
            activeTag === 'all'
              ? 'bg-dark text-white'
              : 'border border-light-border bg-white text-dark hover:border-cyan-ink'
          }`}
        >
          All ({posts.length})
        </button>
        {allTags.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => setActiveTag(tag)}
            className={`rounded-full px-4 py-2 font-mono text-xs font-medium uppercase tracking-[0.08em] transition-colors ${
              activeTag === tag
                ? 'bg-dark text-white'
                : 'border border-light-border bg-white text-dark hover:border-cyan-ink'
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* Typographic Cover Cards */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        {filtered.map((post, idx) => (
          <Link
            key={post.slug}
            href={`/insights/${post.slug}`}
            className="bento-card group flex flex-col justify-between overflow-hidden rounded-[20px] border border-light-border bg-white"
          >
            <div className={`p-6 ${COVER_THEME[idx % COVER_THEME.length]}`}>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] opacity-80">
                {post.readingTime} · {post.tags[0] || 'Cloud'}
              </p>
              <h2 className="mt-3 font-heading text-xl leading-snug font-bold">
                {post.title}
              </h2>
            </div>
            <div className="flex flex-1 flex-col justify-between p-6">
              <p className="text-sm leading-relaxed text-ink-secondary">
                {post.description}
              </p>
              <div className="mt-5 flex items-center justify-between font-mono text-xs font-semibold text-dark group-hover:text-cyan-ink">
                <span>Read article</span>
                <span aria-hidden="true" className="slide-x">
                  →
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

