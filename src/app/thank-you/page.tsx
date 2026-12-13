import type { Metadata } from 'next';
import Link from 'next/link';
import { Section, Eyebrow } from '@/components/ui/Section';

export const metadata: Metadata = {
  title: 'Request received',
  description: 'Thank you for submitting an audit request to InfraEnc.',
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <Section tone="soft" noBorder>
      <div className="mx-auto max-w-xl rounded-[12px] border border-hairline bg-white p-8 shadow-sm">
        <Eyebrow>Request received</Eyebrow>
        <h1 className="mt-2 text-3xl font-bold text-ink">
          We received your audit request.
        </h1>
        <p className="mt-3 text-sm text-ink-secondary">
          A founder will reply within 24 hours with a written scope, mutual NDA,
          and fixed-price quote.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/sample-report"
            className="rounded-[8px] bg-accent px-4 py-2.5 text-sm font-medium text-white hover:bg-accent-hover"
          >
            See a sample report
          </Link>
          <Link
            href="/"
            className="rounded-[8px] border border-border-strong bg-soft px-4 py-2.5 text-sm font-medium text-ink hover:bg-white"
          >
            Back to home
          </Link>
        </div>
      </div>
    </Section>
  );
}
