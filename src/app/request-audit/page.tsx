import type { Metadata } from 'next';
import { siteConfig } from '@content/site.config';
import { Section, Eyebrow } from '@/components/ui/Section';
import { AuditRequestForm } from '@/components/forms/AuditRequestForm';

export const metadata: Metadata = {
  title: 'Request an audit',
  description:
    'Request a fixed-price, read-only cloud infrastructure audit for your AWS, Azure, or Google Cloud account. Quoted within 24 hours.',
  alternates: { canonical: '/request-audit' },
};

export default function RequestAuditPage() {
  return (
    <Section noBorder>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Eyebrow>Intake</Eyebrow>
          <h1 className="mt-2 font-serif text-3xl font-medium tracking-[-0.02em] text-ink sm:text-[2.3rem]">
            Request a cloud infrastructure audit
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
            Share your cloud provider, approximate monthly spend, and priorities.
            We review every submission manually and reply within 24 hours with a
            written scope and fixed-price quote.
          </p>

          <div className="mt-8 space-y-5 border-t border-hairline pt-6 text-sm">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.06em] text-ink-muted">
                Before any access is shared
              </p>
              <p className="mt-1 text-ink-secondary">
                We sign a mutual NDA and written scope agreement first. No cloud
                credentials are requested in this form.
              </p>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.06em] text-ink-muted">
                Delivery window
              </p>
              <p className="mt-1 text-ink-secondary">
                {siteConfig.operatingModel.timeline}
              </p>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.06em] text-ink-muted">
                Revision policy
              </p>
              <p className="mt-1 text-ink-secondary">
                {siteConfig.operatingModel.satisfactionPolicy}
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8">
          <AuditRequestForm />
        </div>
      </div>
    </Section>
  );
}

