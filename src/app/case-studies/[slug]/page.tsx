import { notFound } from 'next/navigation';
import { siteConfig } from '@content/site.config';
import { Section, Eyebrow } from '@/components/ui/Section';

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!siteConfig.features.showCaseStudies) {
    notFound();
  }

  const cs = siteConfig.caseStudies.find((c) => c.slug === slug);
  if (!cs) {
    notFound();
  }

  return (
    <Section>
      <Eyebrow>{cs.industry}</Eyebrow>
      <h1 className="mt-2 text-3xl font-bold text-ink">{cs.title}</h1>
      <p className="mt-3 max-w-2xl text-base text-ink-secondary">{cs.summary}</p>
      <div className="mt-6 space-y-3 text-sm text-ink-body">
        {cs.details.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </Section>
  );
}

