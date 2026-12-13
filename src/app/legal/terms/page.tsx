import type { Metadata } from 'next';
import { siteConfig } from '@content/site.config';
import { Section, Eyebrow } from '@/components/ui/Section';

export const metadata: Metadata = {
  title: 'Terms of Service (Draft)',
  description: 'Draft terms of service for InfraEnc.',
  alternates: { canonical: '/legal/terms' },
};

export default function TermsPage() {
  return (
    <Section noBorder>
      <article className="mx-auto max-w-[65ch]">
        <div className="mb-5 rounded-[4px] border border-[#E6CF91] bg-[#FEF6DF] px-4 py-2 font-mono text-xs text-[#854D0E]">
          Draft document · Have a lawyer review before launch.
        </div>

        <Eyebrow>Legal · Draft</Eyebrow>
        <h1 className="mt-2 font-serif text-3xl font-medium text-ink">
          Terms of Service
        </h1>

        <div className="prose-editorial mt-6">
          <h2>1. Scope</h2>
          <p>
            {siteConfig.brand.name} delivers read-only cloud infrastructure
            audits covering cost, backups, monitoring, and reliability under a
            signed mutual NDA and written scope agreement.
          </p>

          <h2>2. Exclusions</h2>
          <p>
            Audits exclude penetration testing, SOC 2 / ISO 27001 certification,
            and application source-code review.
          </p>

          <h2>3. Revisions &amp; refund</h2>
          <p>{siteConfig.operatingModel.satisfactionPolicy}</p>
        </div>
      </article>
    </Section>
  );
}
