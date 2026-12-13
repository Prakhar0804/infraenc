import type { Metadata } from 'next';
import { siteConfig } from '@content/site.config';
import { Section, Eyebrow } from '@/components/ui/Section';

export const metadata: Metadata = {
  title: 'Privacy Policy (Draft)',
  description:
    'Draft privacy notice for InfraEnc covering India DPDP Act and GDPR basics.',
  alternates: { canonical: '/legal/privacy' },
};

export default function PrivacyPage() {
  return (
    <Section tone="white" noBorder>
      <article className="mx-auto max-w-[65ch]">
        <div className="mb-5 rounded-[8px] border border-[#FDE68A] bg-[#FFFBEB] px-4 py-2 font-mono text-xs text-[#92400E]">
          Draft document · Have a lawyer review before launch.
        </div>

        <Eyebrow>Legal · Draft</Eyebrow>
        <h1 className="mt-2 text-3xl font-bold text-ink">Privacy Policy</h1>

        <div className="prose-editorial mt-6">
          <h2>1. Information collected</h2>
          <p>
            Forms on this site collect only the details you submit (name, work
            email, company, cloud provider, and optional notes) to respond to
            audit inquiries and prepare written quotes.
          </p>

          <h2>2. Legal basis (India DPDP Act &amp; GDPR)</h2>
          <p>
            We process contact data based on your consent and pre-contractual
            steps to scope and deliver an infrastructure audit.
          </p>

          <h2>3. Cloud metadata handling</h2>
          <p>
            Audits use read-only infrastructure configuration and billing data
            only. Access is removed within 2 days of delivery and working notes
            are deleted within 30 days.
          </p>

          <h2>4. Your rights</h2>
          <p>
            You may request access, correction, or deletion of your data at any
            time
            {siteConfig.brand.contactEmail
              ? ` via ${siteConfig.brand.contactEmail}`
              : ' via our contact page'}
            .
          </p>
        </div>
      </article>
    </Section>
  );
}
