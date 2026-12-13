import Link from 'next/link';
import { siteConfig, type FaqItem } from '@content/site.config';
import { Eyebrow } from '@/components/ui/Section';

interface FaqSectionProps {
  items?: readonly FaqItem[];
  title?: string;
}

export function FaqSection({
  items = siteConfig.faqs,
  title = 'Frequently asked questions',
}: FaqSectionProps) {
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <Eyebrow>FAQ</Eyebrow>
        <h2 className="mt-1.5 text-2xl font-bold tracking-[-0.02em] text-ink sm:text-3xl">
          {title}
        </h2>
        <p className="mt-3 text-sm text-ink-secondary">
          Still have questions?{' '}
          <Link href="/contact" className="font-medium text-accent-text hover:underline">
            Book a call →
          </Link>
        </p>
      </div>

      <div className="space-y-3 lg:col-span-8">
        {items.slice(0, 6).map((item) => (
          <details
            key={item.question}
            className="group rounded-[12px] border border-hairline bg-white px-5 py-4 transition-colors open:border-border-strong"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-sm font-semibold text-ink sm:text-base">
              <span>{item.question}</span>
              <span
                aria-hidden="true"
                className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-soft font-mono text-sm text-ink-muted transition-transform duration-200 group-open:rotate-45 group-open:bg-accent-tint group-open:text-accent-text"
              >
                +
              </span>
            </summary>
            <p className="mt-3 max-w-[65ch] border-t border-hairline pt-3 text-sm leading-relaxed text-ink-secondary">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </div>
  );
}
