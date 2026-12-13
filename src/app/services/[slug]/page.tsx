import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { siteConfig } from '@content/site.config';
import { Section, Eyebrow } from '@/components/ui/Section';
import { OpenAuditButton } from '@/components/modals/OpenAuditButton';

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
      <Section tone="soft" className="bg-cloud-grid">
        <Link
          href="/services"
          className="font-mono text-xs font-medium text-ink-muted hover:text-ink"
        >
          ← All services
        </Link>
        <div className="mt-4">
          <Eyebrow>{area.eyebrow}</Eyebrow>
          <h1 className="mt-2 max-w-2xl text-3xl font-bold tracking-[-0.02em] text-ink sm:text-[2.45rem]">
            {area.title}
          </h1>
          <p className="mt-3 max-w-[60ch] text-base text-ink-secondary">
            {area.problemStatement}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <OpenAuditButton area={area.shortTitle}>
              Request an audit
            </OpenAuditButton>
            <Link
              href="/contact"
              className="rounded-[8px] border border-border-strong bg-white px-5 py-3 text-sm font-medium text-ink hover:border-ink"
            >
              Book a free 15-minute call
            </Link>
          </div>
        </div>
      </Section>

      <Section tone="white">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-[12px] border border-hairline bg-soft/50 p-6 lg:col-span-6">
            <Eyebrow>What we check</Eyebrow>
            <ul className="mt-3 space-y-2.5 text-sm text-ink">
              {area.checks.map((check) => (
                <li key={check} className="flex gap-2">
                  <span className="font-mono text-accent-text">—</span>
                  <span>{check}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[12px] border border-hairline bg-soft/50 p-6 lg:col-span-6">
            <Eyebrow>What you receive</Eyebrow>
            <ul className="mt-3 space-y-2.5 text-sm text-ink">
              {area.deliverables.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="font-mono text-accent-text">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 overflow-hidden rounded-[12px] border border-border-dark bg-navy p-5 text-ink-on-dark">
          <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#38BDF8]">
            {area.cliSnippet.label}
          </p>
          <pre className="mt-2 overflow-x-auto font-mono text-xs leading-relaxed text-ink-on-dark">
            <code>{area.cliSnippet.code}</code>
          </pre>
        </div>
      </Section>

      <Section tone="soft">
        <Eyebrow>Typical Findings</Eyebrow>
        <div className="mt-4 overflow-x-auto rounded-[12px] border border-hairline bg-white">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border-strong bg-soft text-xs text-ink-muted">
                <th className="px-4 py-3 font-mono uppercase">Area</th>
                <th className="px-4 py-3 font-mono uppercase">Observation</th>
                <th className="px-4 py-3 font-mono uppercase">Impact</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {area.typicalFindings.map((finding) => (
                <tr key={finding.area} className="align-top">
                  <td className="whitespace-nowrap px-4 py-3.5 font-medium text-ink">
                    {finding.area}
                  </td>
                  <td className="min-w-[220px] px-4 py-3.5 text-ink-secondary">
                    {finding.observation}
                  </td>
                  <td className="min-w-[180px] px-4 py-3.5 text-ink-secondary">
                    {finding.impact}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section tone="white" noBorder>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-5">
            {otherAreas.map((other) => (
              <Link
                key={other.slug}
                href={`/services/${other.slug}`}
                className="font-mono text-xs font-medium text-accent-text hover:underline"
              >
                {other.shortTitle} →
              </Link>
            ))}
          </div>
          <OpenAuditButton>Request an audit</OpenAuditButton>
        </div>
      </Section>
    </>
  );
}
