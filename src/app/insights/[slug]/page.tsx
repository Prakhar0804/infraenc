import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { getAllInsightPosts, getInsightPostBySlug } from '@/lib/insights';
import { Band, Eyebrow } from '@/components/ui/Band';
import { ClosingDarkBand } from '@/components/home/ClosingDarkBand';

export function generateStaticParams() {
  return getAllInsightPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getInsightPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/insights/${post.slug}` },
  };
}

export default async function InsightPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getInsightPostBySlug(slug);
  if (!post) notFound();

  return (
    <>
      <Band tone="tinted" innerClassName="pb-12">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/insights"
            className="font-mono text-xs font-semibold text-cyan-ink hover:underline"
          >
            ← Back to insights
          </Link>
          <div className="mt-4">
            <Eyebrow>
              {post.readingTime} · {post.publishedAt}
            </Eyebrow>
          </div>
          <h1 className="mt-2 font-heading text-3xl leading-[1.1] font-bold tracking-[-0.025em] text-dark sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 text-base text-ink-secondary">{post.description}</p>
        </div>
      </Band>

      <Band tone="light">
        <article className="prose-editorial mx-auto max-w-3xl text-base leading-relaxed">
          <MDXRemote source={post.content} />
        </article>
      </Band>

      <ClosingDarkBand />
    </>
  );
}

