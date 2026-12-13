import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';
import { getAllInsightPosts, getInsightPostBySlug } from '@/lib/insights';
import { Section } from '@/components/ui/Section';
import { OpenAuditButton } from '@/components/modals/OpenAuditButton';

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
    openGraph: {
      title: post.title,
      description: post.description,
      images: [`/api/og?title=${encodeURIComponent(post.title)}`],
    },
  };
}

export default async function InsightDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getInsightPostBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <Section tone="white" noBorder>
      <article className="mx-auto max-w-[68ch]">
        <Link
          href="/insights"
          className="font-mono text-xs font-medium text-ink-muted hover:text-ink"
        >
          ← Back to Insights
        </Link>

        <header className="mt-6 border-b border-hairline pb-6">
          <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-ink-muted">
            <time dateTime={post.publishedAt}>{post.publishedAt}</time>
            <span>·</span>
            <span>{post.readingTime}</span>
            <span>·</span>
            <span>{post.author}</span>
          </div>
          <h1 className="mt-3 text-3xl font-bold leading-[1.16] tracking-[-0.02em] text-ink sm:text-[2.3rem]">
            {post.title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-ink-secondary">
            {post.description}
          </p>
        </header>

        <div className="prose-editorial mt-8">
          <MDXRemote
            source={post.content}
            options={{
              mdxOptions: {
                remarkPlugins: [remarkGfm],
              },
            }}
          />
        </div>

        <footer className="mt-12 rounded-[12px] border border-hairline bg-soft p-6">
          <p className="text-lg font-bold text-ink">
            Want a structured review of your cloud environment?
          </p>
          <p className="mt-1 text-sm text-ink-secondary">
            InfraEnc performs read-only audits across Cost, Backups, Monitoring,
            and Reliability in 5 to 10 working days.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <OpenAuditButton className="rounded-[8px] bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-hover">
              Request an audit
            </OpenAuditButton>
            <Link
              href="/sample-report"
              className="rounded-[8px] border border-border-strong bg-white px-4 py-2 text-sm font-medium text-ink hover:border-ink"
            >
              See a sample report
            </Link>
          </div>
        </footer>
      </article>
    </Section>
  );
}
