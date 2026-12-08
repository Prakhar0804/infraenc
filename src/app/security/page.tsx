import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@content/site.config';
import { Section, Eyebrow } from '@/components/ui/Section';
import { ReadOnlyAccessDiagram } from '@/components/diagrams/ReadOnlyAccessDiagram';

export const metadata: Metadata = {
  title: 'Security & data handling',
  description:
    'How InfraEnc protects your cloud account: read-only permissions, mutual NDA, vetted specialists under NDA, 2-day access removal, and 30-day data deletion.',
  alternates: { canonical: '/security' },
};

export default function SecurityPage() {
  return (
    <>
      <Section>
        <Eyebrow>Governance &amp; Trust</Eyebrow>
        <h1 className="mt-2 max-w-3xl font-serif text-3xl font-medium tracking-[-0.02em] text-ink sm:text-[2.6rem]">
          Read-only access, signed NDA, and strict deletion timelines
        </h1>
        <p className="mt-4 max-w-[65ch] text-base leading-relaxed text-ink-secondary">
          Granting an outside party visibility into your cloud account requires
          clear technical and legal guardrails. Here is exactly how we handle
          access, people, and exported metadata—without overstating certifications.
        </p>
      </Section>

      <Section dark>
        <ReadOnlyAccessDiagram />
      </Section>

      <Section>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="rounded-[6px] border border-hairline bg-elevated p-6">
            <p className="font-mono text-xs text-accent">01 · ACCESS BOUNDARY</p>
            <h2 className="mt-2 font-serif text-xl font-medium text-ink">
              Read-only permissions only
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              We never request root access, console admin roles, SSH keys, or
              database row-level access to customer PII. We inspect infrastructure
              configuration, utilisation metrics, billing exports, and backup/alarm
              settings via read-only IAM / Reader / Viewer roles.
            </p>
          </div>

          <div className="rounded-[6px] border border-hairline bg-elevated p-6">
            <p className="font-mono text-xs text-accent">02 · CONTRACTUAL</p>
            <h2 className="mt-2 font-serif text-xl font-medium text-ink">
              Mutual NDA &amp; written scope first
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              No work begins until both parties sign a mutual NDA and a written
              scope agreement specifying the cloud accounts/projects in scope,
              deliverables, fixed fee, and timeline.
            </p>
          </div>

          <div className="rounded-[6px] border border-hairline bg-elevated p-6">
            <p className="font-mono text-xs text-accent">03 · WHO SEES YOUR ACCOUNT</p>
            <h2 className="mt-2 font-serif text-xl font-medium text-ink">
              Founders + vetted independent specialists
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              {siteConfig.operatingModel.summary} Access is provisioned solely to
              the named individuals assigned to your engagement and never shared
              broadly.
            </p>
          </div>

          <div className="rounded-[6px] border border-hairline bg-elevated p-6">
            <p className="font-mono text-xs text-accent">04 · END OF ENGAGEMENT</p>
            <h2 className="mt-2 font-serif text-xl font-medium text-ink">
              2-day revocation &amp; 30-day data deletion
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
              Within 2 days of report delivery, we confirm removal of our read-only
              role (and walk you through deleting it on your side). All working
              notes, architecture exports, and diagnostic snapshots are deleted
              within 30 days of delivery.
            </p>
          </div>
        </div>
      </Section>

      <Section noBorder>
        <div className="rounded-[6px] border border-hairline bg-subtle/50 p-7">
          <h2 className="font-serif text-xl font-medium text-ink">
            Honest note on scope &amp; compliance
          </h2>
          <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-ink-secondary">
            InfraEnc is an infrastructure audit agency, not a cybersecurity firm
            or accredited compliance auditor. We do not hold SOC 2 or ISO 27001
            certifications, and we do not perform penetration testing or certify
            your environment for regulatory compliance.
          </p>
          <div className="mt-5">
            <Link
              href="/request-audit"
              className="rounded-[5px] bg-accent px-4 py-2.5 text-sm font-medium text-white hover:bg-accent-hover"
            >
              Request an audit
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}

