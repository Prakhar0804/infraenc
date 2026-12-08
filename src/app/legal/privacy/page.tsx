import type { Metadata } from 'next';
import { siteConfig } from '@content/site.config';
import { Section, Eyebrow } from '@/components/ui/Section';

export const metadata: Metadata = {
  title: 'Privacy Policy (Draft)',
  description:
    'Draft privacy notice for InfraEnc covering India DPDP Act and GDPR principles.',
  alternates: { canonical: '/legal/privacy' },
};

export default function PrivacyPage() {
  return (
    <Section noBorder>
      <article className="mx-auto max-w-[68ch]">
        <div className="mb-6 rounded-[4px] border border-[#E6CF91] bg-[#FEF6DF] px-4 py-2.5 font-mono text-xs text-[#854D0E]">
          Draft document · Have a lawyer review before launch.
        </div>

        <Eyebrow>Legal · Draft</Eyebrow>
        <h1 className="mt-2 font-serif text-3xl font-medium text-ink">
          Privacy Policy
        </h1>
        <p className="mt-2 font-mono text-xs text-ink-muted">
          Applies to {siteConfig.brand.name} ({siteConfig.brand.contactEmail})
        </p>

        <div className="prose-editorial mt-8">
          <h2>1. Data we collect</h2>
          <p>
            When you submit an audit request, contact inquiry, or optional sample
            report request on this website, we collect the contact and company
            information you provide (such as your name, work email, company name,
            website, cloud provider selection, and message notes).
          </p>

          <h2>2. Purpose &amp; lawful basis (DPDP Act &amp; GDPR)</h2>
          <p>
            We process this information solely to respond to your inquiry,
            prepare a fixed-price audit quote, execute a mutual NDA and written
            scope agreement, and deliver our cloud infrastructure audit services.
            Under the Digital Personal Data Protection Act (India) and GDPR
            (UK/EU), we rely on your consent and pre-contractual / contractual
            necessity.
          </p>

          <h2>3. Cloud environment metadata during audits</h2>
          <p>
            During an engagement, InfraEnc accesses only read-only infrastructure
            configuration, utilisation metrics, and billing metadata. We do not
            require access to your end-customers&apos; personal data. All working
            notes and exported infrastructure metadata are deleted within 30 days
            of report delivery, and read-only access is removed within 2 days.
          </p>

          <h2>4. Sub-processors &amp; specialists</h2>
          <p>
            Technical audit tasks may be performed by vetted independent cloud
            specialists bound by confidentiality agreements and NDAs. We do not
            sell or rent contact data to third parties.
          </p>

          <h2>5. Your rights</h2>
          <p>
            You may request access, correction, or deletion of your personal
            information—or withdraw consent—at any time by emailing{' '}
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

