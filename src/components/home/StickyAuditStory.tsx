import Link from 'next/link';
import { Band, Eyebrow } from '@/components/ui/Band';
import { ProcessStepIllustration } from '@/components/illustrations/CloudIllustrations';
import { StickyStepRail } from './StickyStepRail';

const STORY_STEPS = [
  {
    num: '01',
    rail: 'Scope & NDA',
    title: 'Scope & mutual NDA',
    detail: 'Confirm accounts, sign NDA, fix quote.',
  },
  {
    num: '02',
    rail: 'Read-only IAM',
    title: 'Read-only access',
    detail: 'Scoped viewer role, zero write permissions.',
  },
  {
    num: '03',
    rail: 'Cost scan',
    title: 'Cost & waste scan',
    detail: 'Spot idle servers, unattached disks, plan gaps.',
  },
  {
    num: '04',
    rail: 'Checks',
    title: 'Backup & alert checks',
    detail: 'Verify snapshot restores and alarm thresholds.',
  },
  {
    num: '05',
    rail: 'Report',
    title: '5-part written report',
    detail: 'Severity findings, Risk Matrix, fix sequence.',
  },
  {
    num: '06',
    rail: 'Handoff',
    title: 'Walkthrough & cleanup',
    detail: 'Founder review; access dropped in 2 days.',
  },
];

export function StickyAuditStory() {
  return (
    <Band tone="dark" id="how-audit-works" className="cv-story">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        <div className="lg:sticky lg:top-28 lg:col-span-5">
          <Eyebrow on="dark">How an Audit Works</Eyebrow>
          <h2 className="mt-2 font-heading text-[2rem] leading-[1.12] font-bold tracking-[-0.025em] text-white sm:text-[2.75rem]">
            Six clear steps, zero edits
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ink-on-dark-muted">
            Vetted specialists review under NDA, supervised by the founders.
          </p>

          <StickyStepRail
            steps={STORY_STEPS.map((s) => ({ num: s.num, rail: s.rail }))}
          />

          <div className="mt-7">
            <Link
              href="/how-it-works"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-cyan hover:underline"
            >
              <span>Process & IAM roles</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-7">
          {STORY_STEPS.map((st, idx) => (
            <div
              key={st.num}
              id={`audit-story-step-${idx}`}
              data-step-idx={idx}
              className="flex flex-col justify-between gap-5 rounded-[20px] border border-dark-border bg-dark-card p-6 sm:flex-row sm:items-center sm:p-7"
            >
              <div>
                <span className="font-mono text-3xl font-bold text-cyan tabular-nums">
                  {st.num}
                </span>
                <h3 className="mt-2 font-heading text-xl font-bold text-white">
                  {st.title}
                </h3>
                <p className="mt-1.5 max-w-md text-sm leading-relaxed text-ink-on-dark-muted">
                  {st.detail}
                </p>
              </div>
              <div className="shrink-0 self-start sm:self-center">
                <ProcessStepIllustration step={idx + 1} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Band>
  );
}
