import Link from 'next/link';
import { Section, Eyebrow } from '@/components/ui/Section';

export default function NotFound() {
  return (
    <Section noBorder>
      <div className="mx-auto max-w-xl py-10">
        <Eyebrow>404 · Page Not Found</Eyebrow>
        <h1 className="mt-2 font-serif text-3xl font-medium text-ink sm:text-4xl">
          That page does not exist.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
          The URL may have changed or been mistyped. Use one of the links below
          to inspect our audit scope, sample report, or intake form.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href="/"
            className="rounded-[5px] bg-accent px-4 py-2.5 text-sm font-medium text-white hover:bg-accent-hover"
          >
            Back to home
          </Link>
          <Link
            href="/sample-report"
            className="rounded-[5px] border border-border-strong bg-elevated px-4 py-2.5 text-sm font-medium text-ink hover:bg-subtle"
          >
            Sample report
          </Link>
          <Link
            href="/request-audit"
            className="rounded-[5px] border border-border-strong bg-elevated px-4 py-2.5 text-sm font-medium text-ink hover:bg-subtle"
          >
            Request an audit
          </Link>
        </div>
      </div>
    </Section>
  );
}

