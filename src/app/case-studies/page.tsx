import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { siteConfig } from '@content/site.config';
import { Band, Eyebrow } from '@/components/ui/Band';

export const metadata: Metadata = {
  title: 'Case Studies',
  description: 'Client infrastructure audit stories and measured outcomes.',
};

export default function CaseStudiesPage() {
  if (!siteConfig.features.showCaseStudies || siteConfig.caseStudies.length === 0) {
    notFound();
  }

  return (
    <Band tone="tinted">
      <Eyebrow>Case Studies</Eyebrow>
      <h1 className="mt-2 font-heading text-4xl font-bold text-dark">
        Client outcomes
      </h1>
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        {siteConfig.caseStudies.map((cs) => (
          <Link
            key={cs.slug}
            href={`/case-studies/${cs.slug}`}
            className="bento-card rounded-[20px] border border-light-border bg-white p-6"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-cyan-ink">
              {cs.industry}
            </p>
            <h2 className="mt-2 font-heading text-xl font-bold text-dark">
              {cs.title}
            </h2>
            <p className="mt-2 text-sm text-ink-secondary">{cs.summary}</p>
          </Link>
        ))}
      </div>
    </Band>
  );
}

