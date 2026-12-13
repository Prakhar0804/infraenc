import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import { Band, Eyebrow } from '@/components/ui/Band';

export const metadata: Metadata = {
  title: 'Request Received',
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <Band tone="tinted">
      <div className="mx-auto max-w-xl rounded-[24px] border border-light-border bg-white p-8 text-center shadow-lg sm:p-10">
        <CheckCircle2 className="mx-auto h-10 w-10 text-cyan-ink" />
        <div className="mt-4">
          <Eyebrow>Request Received</Eyebrow>
        </div>
        <h1 className="mt-2 font-heading text-3xl font-bold text-dark">
          Thank you — we have your inquiry
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
          Expect a response within 1 working day with next steps, mutual NDA draft, and a fixed price quote.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="rounded-[12px] bg-dark px-5 py-3 text-sm font-semibold text-white hover:bg-dark-card"
          >
            Back to homepage
          </Link>
          <Link
            href="/sample-report"
            className="rounded-[12px] border border-light-border bg-tinted px-5 py-3 text-sm font-semibold text-dark"
          >
            See sample report
          </Link>
        </div>
      </div>
    </Band>
  );
}

