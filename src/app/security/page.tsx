import type { Metadata } from 'next';
import { ShieldCheck, KeyRound, Trash2, FileCheck } from 'lucide-react';
import { siteConfig } from '@content/site.config';
import { Band, Eyebrow } from '@/components/ui/Band';
import { TriggerAuditButton } from '@/components/modals/TriggerAuditButton';
import { SecurityVaultIllustration } from '@/components/illustrations/CloudIllustrations';

export const metadata: Metadata = {
  title: 'Security & Read-Only Access',
  description:
    'Strict read-only cloud access, NDA before inspection, 2-day access removal, and 30-day note deletion.',
  alternates: { canonical: '/security' },
};

const SECURITY_CARDS = [
  {
    icon: ShieldCheck,
    title: 'Zero write access',
    detail:
      'Every account connects via scoped read-only IAM roles. We inspect config & telemetry without touching production state.',
  },
  {
    icon: FileCheck,
    title: 'Mutual NDA upfront',
    detail:
      'Confidentiality terms are signed before any credential, diagram, or billing export is shared.',
  },
  {
    icon: KeyRound,
    title: '2-day access expiry',
    detail: siteConfig.operatingModel.accessRemovalWindow,
  },
  {
    icon: Trash2,
    title: '30-day note deletion',
    detail: siteConfig.operatingModel.dataDeletionWindow,
  },
];

export default function SecurityPage() {
  return (
    <>
      {/* Dark Security Hero + Dark Checklist Panels */}
      <section className="bg-dark pt-28 pb-20 text-white sm:pt-32">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Eyebrow on="dark">Data Handling & Access Policy</Eyebrow>
              <h1 className="mt-3 font-heading text-4xl leading-[1.06] font-bold tracking-[-0.03em] text-white sm:text-5xl">
                Strict read-only inspection, short access windows
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-on-dark-muted">
                We enforce minimum privileges, revoke tokens immediately after report handoff, and never pull application databases.
              </p>
              <div className="mt-7">
                <TriggerAuditButton>Request an audit</TriggerAuditButton>
              </div>
            </div>
            <div className="flex justify-center lg:col-span-5">
              <SecurityVaultIllustration className="w-full max-w-sm" />
            </div>
          </div>

          {/* Checklist Panels on Dark Surface */}
          <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {SECURITY_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="rounded-[20px] border border-dark-border bg-dark-card p-6"
                >
                  <Icon className="h-6 w-6 text-cyan" />
                  <h2 className="mt-4 font-heading text-lg font-bold text-white">
                    {card.title}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-ink-on-dark-muted">
                    {card.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Light: What we never inspect */}
      <Band tone="light">
        <div className="max-w-3xl">
          <Eyebrow>Clear Data Boundary</Eyebrow>
          <h2 className="mt-2 font-heading text-2xl font-bold text-dark sm:text-3xl">
            What InfraEnc never accesses
          </h2>
          <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {[
              'Customer database records or PII rows',
              'Application source code repositories',
              'API secrets, tokens, or TLS private keys',
              'Write or shell permissions on instances',
            ].map((item) => (
              <li
                key={item}
                className="rounded-[14px] border border-light-border bg-tinted/50 px-4 py-3.5 text-sm font-medium text-dark"
              >
                • {item}
              </li>
            ))}
          </ul>
        </div>
      </Band>
    </>
  );
}

