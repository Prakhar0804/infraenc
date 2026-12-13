import type { Metadata } from 'next';
import { ShieldCheck, FileCheck, KeyRound } from 'lucide-react';
import { Band, Eyebrow } from '@/components/ui/Band';
import { AuditRequestForm } from '@/components/forms/AuditRequestForm';

export const metadata: Metadata = {
  title: 'Request an audit',
  description:
    'Share your cloud provider and work email to get a fixed-price audit scope within 24 hours.',
  alternates: { canonical: '/request-audit' },
};

export default function RequestAuditPage() {
  return (
    <Band tone="light">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-[24px] bg-dark p-7 text-white sm:p-9 lg:col-span-5">
          <div>
            <Eyebrow on="dark">Audit Intake</Eyebrow>
            <h1 className="mt-3 font-heading text-3xl leading-[1.1] font-bold text-white sm:text-4xl">
              Request a fixed-price cloud audit
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-ink-on-dark-muted">
              Start with your company and cloud provider. All detailed fields are optional on step 2.
            </p>
          </div>

          <ul className="mt-8 space-y-3 border-t border-dark-border pt-6 text-xs text-ink-on-dark-muted">
            <li className="flex items-center gap-2.5">
              <ShieldCheck className="h-4 w-4 shrink-0 text-cyan" />
              <span>Read-only IAM access · Zero production writes</span>
            </li>
            <li className="flex items-center gap-2.5">
              <FileCheck className="h-4 w-4 shrink-0 text-cyan" />
              <span>Mutual NDA signed before inspection</span>
            </li>
            <li className="flex items-center gap-2.5">
              <KeyRound className="h-4 w-4 shrink-0 text-cyan" />
              <span>Access revoked within 2 days of handoff</span>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-7">
          <AuditRequestForm />
        </div>
      </div>
    </Band>
  );
}

