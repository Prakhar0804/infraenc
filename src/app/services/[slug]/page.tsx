import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { siteConfig } from '@content/site.config';
import { Section, Eyebrow } from '@/components/ui/Section';

export function generateStaticParams() {
  return siteConfig.auditAreas.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const area = siteConfig.auditAreas.find((a) => a.slug === slug);
  if (!area) return {};
  return {
    title: area.title,
    description: area.summary,
    alternates: { canonical: `/services/${area.slug}` },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = siteConfig.auditAreas.find((a) => a.slug === slug);

  if (!area) {
    notFound();
  }

  const otherAreas = siteConfig.auditAreas.filter((a) => a.slug !== area.slug);

  return (
    <>
      <Section>
        <div className="mb-4">
          <Link
            href="/services"
            className="editorial-link font-mono text-xs text-ink-muted"
          >
            ← All audit services
          </Link>
        </div>
        <Eyebrow>Service Detail · {area.shortTitle}</Eyebrow>
        <h1 className="mt-2 max-w-3xl font-serif text-3xl font-medium tracking-[-0.02em] text-ink sm:text-[2.6rem]">
          {area.title}
        </h1>
        <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-ink-secondary">
          {area.problemStatement}
        </p>
      </Section>

      <Section>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="rounded-[6px] border border-hairline bg-elevated p-6 lg:col-span-6">
            <Eyebrow>What we check</Eyebrow>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink">
              {area.checks.map((check) => (
                <li key={check} className="flex gap-2.5">
                  <span className="font-mono text-accent">—</span>
                  <span>{check}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[6px] border border-hairline bg-elevated p-6 lg:col-span-6">
            <Eyebrow>What you receive</Eyebrow>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink">
              {area.deliverables.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="font-mono text-accent">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section>
        <Eyebrow>Typical Findings (Non-Client-Specific Examples)</Eyebrow>
        <h2 className="mt-2 font-serif text-2xl font-medium text-ink">
          Common patterns we surface in growing software accounts
        </h2>
        <div className="mt-6 overflow-x-auto rounded-[6px] border border-hairline bg-elevated">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border-strong bg-subtle/60 text-xs font-medium text-ink-muted">
                <th className="px-5 py-3 font-mono uppercase tracking-[0.06em]">
                  Focus Area
                </th>
                <th className="px-5 py-3 font-mono uppercase tracking-[0.06em]">
                  Typical Observation
                </th>
                <th className="px-5 py-3 font-mono uppercase tracking-[0.06em]">
                  Operational Impact
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {area.typicalFindings.map((finding) => (
                <tr key={finding.area} className="align-top">
                  <td className="whitespace-nowrap px-5 py-4 font-medium text-ink">
                    {finding.area}
                  </td>
                  <td className="min-w-[240px] px-5 py-4 text-ink-secondary">
                    {finding.observation}
                  </td>
                  <td className="min-w-[220px] px-5 py-4 text-ink-secondary">
                    {finding.impact}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section noBorder>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.06em] text-ink-muted">
              Explore other audit pillars
            </p>
            <div className="mt-2 flex flex-wrap gap-4">
              {otherAreas.map((other) => (
                <Link
                  key={other.slug}
                  href={`/services/${other.slug}`}
                  className="editorial-link text-sm text-ink"
                >
                  {other.shortTitle} →
                </Link>
              ))}
            </div>
          </div>
          <Link
            href="/request-audit"
            className="rounded-[5px] bg-accent px-5 py-3 text-sm font-medium text-white hover:bg-accent-hover"
          >
            Request an audit
          </Link>
        </div>
      </Section>
    </>
  );
}

