import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { siteConfig } from '@content/site.config';
import { Band, Eyebrow } from '@/components/ui/Band';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  if (!siteConfig.features.showCaseStudies) return {};
  const { slug } = await params;
  const cs = siteConfig.caseStudies.find((c) => c.slug === slug);
  if (!cs) return {};
  return { title: cs.title, description: cs.summary };
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  if (!siteConfig.features.showCaseStudies || siteConfig.caseStudies.length === 0) {
    notFound();
  }
  const { slug } = await params;
  const cs = siteConfig.caseStudies.find((c) => c.slug === slug);
  if (!cs) notFound();

  return (
    <Band tone="light">
      <Link href="/case-studies" className="font-mono text-xs text-cyan-ink hover:underline">
        ← All case studies
      </Link>
      <div className="mt-5 max-w-3xl">
        <Eyebrow>{cs.industry}</Eyebrow>
        <h1 className="mt-2 font-heading text-4xl font-bold text-dark">
          {cs.title}
        </h1>
        <p className="mt-4 text-base text-ink-secondary">{cs.summary}</p>
      </div>
    </Band>
  );
}

