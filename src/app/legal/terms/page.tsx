import type { Metadata } from 'next';
import { siteConfig } from '@content/site.config';
import { Section, Eyebrow } from '@/components/ui/Section';

export const metadata: Metadata = {
  title: 'Terms of Service (Draft)',
  description:
    'Draft terms of service and engagement scope guidelines for InfraEnc.',
  alternates: { canonical: '/legal/terms' },
};

export default function TermsPage() {
  return (
    <Section noBorder>
      <article className="mx-auto max-w-[68ch]">
        <div className="mb-6 rounded-[4px] border border-[#E6CF91] bg-[#FEF6DF] px-4 py-2.5 font-mono text-xs text-[#854D0E]">
          Draft document · Have a lawyer review before launch.
        </div>

        <Eyebrow>Legal · Draft</Eyebrow>
        <h1 className="mt-2 font-serif text-3xl font-medium text-ink">
          Terms of Service
        </h1>

        <div className="prose-editorial mt-8">
          <h2>1. Scope of services</h2>
          <p>
            {siteConfig.brand.name} provides read-only cloud infrastructure audits
            focused on Cost, Backups &amp; recovery, Monitoring &amp; alerts, and
            Reliability. Specific deliverables, timelines (typically 5 to 10
            working days), and fixed fees are governed by the written scope
            agreement and mutual NDA executed before each engagement.
          </p>

          <h2>2. Exclusions</h2>
          <p>
            Our audits explicitly exclude penetration testing, vulnerability
            exploitation, compliance certifications (such as SOC 2 or ISO 27001),
            application source-code review, and hands-on implementation of
            infrastructure changes.
          </p>

          <h2>3. Client responsibility</h2>
          <p>
            You remain solely responsible for provisioning read-only permissions,
            reviewing recommendations before applying them to production, and
            verifying backups before executing clean-up actions.
          </p>

          <h2>4. Revisions &amp; satisfaction policy</h2>
          <p>
            Each delivered audit includes one free scope-aligned revision. If you
            remain unsatisfied after that revision is delivered, we provide a
            50% refund of the audit fee as outlined in your scope agreement.
          </p>

          <h2>5. Contact</h2>
          <p>
            Questions regarding these draft terms can be directed to{' '}
            <a href={`mailto:${siteConfig.brand.contactEmail}`}>
              {siteConfig.brand.contactEmail}
            </a>
            .
          </p>
        </div>
      </article>
    </Section>
  );
}

