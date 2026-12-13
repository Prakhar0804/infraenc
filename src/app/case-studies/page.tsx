import { notFound } from 'next/navigation';
import Link from 'next/link';
import { siteConfig } from '@content/site.config';
import { Section, Eyebrow } from '@/components/ui/Section';

export default function CaseStudiesPage() {
  if (!siteConfig.features.showCaseStudies || siteConfig.caseStudies.length === 0) {
    notFound();
  }

  return (
    <Section>
      <Eyebrow>Case Studies</Eyebrow>
      <h1 className="mt-2 text-3xl font-bold text-ink">Client Case Studies</h1>
      <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
        {siteConfig.caseStudies.map((cs) => (
          <Link
            key={cs.slug}
            href={`/case-studies/${cs.slug}`}
            className="card-interactive rounded-[12px] border border-hairline bg-white p-6"
          >
            <span className="font-mono text-xs text-accent-text">{cs.industry}</span>
            <h2 className="mt-2 text-lg font-semibold text-ink">{cs.title}</h2>
            <p className="mt-2 text-sm text-ink-secondary">{cs.summary}</p>
          </Link>
        ))}
      </div>
    </Section>
  );
}

