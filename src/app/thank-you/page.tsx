import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig } from '@content/site.config';
import { Section, Eyebrow } from '@/components/ui/Section';

export const metadata: Metadata = {
  title: 'Request received',
  description: 'Thank you for submitting an audit request to InfraEnc.',
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <Section noBorder>
      <div className="mx-auto max-w-2xl rounded-[6px] border border-border-strong bg-elevated p-8 sm:p-10">
        <Eyebrow>Audit request received</Eyebrow>
        <h1 className="mt-2 font-serif text-3xl font-medium text-ink">
          Thank you—we have logged your audit request.
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
          A confirmation email has been sent to your work address (if SMTP is active).
          One of our founders will review your details and reply within 24 hours.
        </p>

        <div className="mt-7 border-t border-hairline pt-6">
          <h2 className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted">
            What happens next
          </h2>
          <ol className="mt-3 space-y-2.5 text-sm text-ink-secondary">
            <li>1. We confirm scope and send a fixed-price quote within 24 hours.</li>
            <li>2. We execute a mutual NDA and written scope agreement.</li>
            <li>3. We share step-by-step instructions to create a read-only IAM / Reader / Viewer role.</li>
            <li>4. Your written report is delivered in 5 to 10 working days.</li>
          </ol>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/sample-report"
            className="rounded-[5px] bg-accent px-4 py-2.5 text-sm font-medium text-white hover:bg-accent-hover"
          >
            Review sample report
          </Link>
          <Link
            href="/"
            className="rounded-[5px] border border-border-strong bg-paper px-4 py-2.5 text-sm font-medium text-ink hover:bg-subtle"
          >
            Back to home
          </Link>
        </div>

        <p className="mt-6 font-mono text-xs text-ink-muted">
          Questions? Email {siteConfig.brand.contactEmail}
        </p>
      </div>
    </Section>
  );
}

