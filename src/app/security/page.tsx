import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@content/site.config';
import { Section, Eyebrow } from '@/components/ui/Section';
import { ReadOnlyAccessDiagram } from '@/components/diagrams/ReadOnlyAccessDiagram';

export const metadata: Metadata = {
  title: 'Security & data handling',
  description:
    'Read-only cloud permissions, mutual NDA, vetted specialists under NDA, 2-day access removal, and 30-day data deletion.',
  alternates: { canonical: '/security' },
};

const RULES = [
  {
    code: '01 · READ-ONLY',
    title: 'Zero write permissions',
    body: 'We use AWS ReadOnlyAccess, Azure Reader, or GCP Viewer roles only. No root credentials, write keys, or customer PII access.',
  },
  {
    code: '02 · LEGAL',
    title: 'Mutual NDA & written scope',
    body: 'Both parties sign an NDA and scope document listing exact accounts before any review starts.',
  },
  {
    code: '03 · PEOPLE',
    title: 'Vetted specialists under NDA',
    body: siteConfig.operatingModel.summary,
  },
  {
    code: '04 · CLEAN EXIT',
    title: '2-day revocation & 30-day deletion',
    body: 'Access is removed within 2 days of report delivery. Notes and exports are deleted within 30 days.',
  },
];

export default function SecurityPage() {
  return (
    <>
      <Section className="bg-blueprint-grid">
        <Eyebrow>Access &amp; Data Handling</Eyebrow>
        <h1 className="mt-2 max-w-2xl font-serif text-3xl font-medium tracking-[-0.02em] text-ink sm:text-[2.5rem]">
          Read-only access. Revoked in 2 days. Deleted in 30.
        </h1>
        <p className="mt-3 max-w-[58ch] text-base text-ink-secondary">
          Clear technical and contractual guardrails for your cloud account.
        </p>
        <div className="mt-6">
          <Link
            href="/request-audit"
            className="inline-block rounded-[5px] bg-accent px-5 py-2.5 text-sm font-medium text-white hover:bg-accent-hover"
          >
            Request an audit
          </Link>
        </div>
      </Section>

      <Section dark>
        <ReadOnlyAccessDiagram />
      </Section>

      <Section>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {RULES.map((rule) => (
            <div
              key={rule.code}
              className="rounded-[6px] border border-hairline bg-elevated p-5"
            >
              <p className="font-mono text-xs text-accent">{rule.code}</p>
              <h2 className="mt-1.5 font-serif text-xl font-medium text-ink">
                {rule.title}
              </h2>
              <p className="mt-2 text-sm text-ink-secondary">{rule.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section noBorder>
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[6px] border border-border-strong bg-elevated p-6">
          <p className="max-w-xl text-sm text-ink-secondary">
            InfraEnc performs infrastructure audits only—not penetration testing or
            SOC 2 / ISO 27001 certification.
          </p>
          <Link
            href="/request-audit"
            className="rounded-[5px] bg-accent px-5 py-2.5 text-sm font-medium text-white hover:bg-accent-hover"
          >
            Request an audit
          </Link>
        </div>
      </Section>
    </>
  );
}
