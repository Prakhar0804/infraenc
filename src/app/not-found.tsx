import Link from 'next/link';
import { Section, Eyebrow } from '@/components/ui/Section';
import { OpenAuditButton } from '@/components/modals/OpenAuditButton';

export default function NotFound() {
  return (
    <Section tone="soft" noBorder>
      <div className="mx-auto max-w-xl rounded-[12px] border border-hairline bg-white p-8 shadow-sm">
        <Eyebrow>404 · Page Not Found</Eyebrow>
        <h1 className="mt-2 text-3xl font-bold text-ink">
          That page does not exist.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
          The URL may have changed or is not enabled yet. Return home or review
          our sample report.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/"
            className="rounded-[8px] border border-border-strong bg-soft px-4 py-2.5 text-sm font-medium text-ink hover:bg-white"
          >
            Back to home
          </Link>
          <OpenAuditButton className="rounded-[8px] bg-accent px-4 py-2.5 text-sm font-medium text-white hover:bg-accent-hover">
            Request an audit
          </OpenAuditButton>
        </div>
      </div>
    </Section>
  );
}
