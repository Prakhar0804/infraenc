import { siteConfig, type FaqItem } from '@content/site.config';
import { Eyebrow } from '@/components/ui/Section';

interface FaqSectionProps {
  items?: readonly FaqItem[];
  title?: string;
}

export function FaqSection({
  items = siteConfig.faqs,
  title = 'Common questions',
}: FaqSectionProps) {
  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <Eyebrow>FAQ</Eyebrow>
        <h2 className="mt-2 font-serif text-2xl font-medium tracking-[-0.015em] text-ink sm:text-[1.85rem]">
          {title}
        </h2>
      </div>

      <div className="divide-y divide-hairline border-t border-b border-hairline lg:col-span-8">
        {items.slice(0, 6).map((item) => (
          <details key={item.question} className="group py-4">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-left text-base font-medium text-ink transition-colors hover:text-accent">
              <span>{item.question}</span>
              <span
                aria-hidden="true"
                className="mt-0.5 font-mono text-sm text-ink-muted transition-transform group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-2.5 max-w-[65ch] text-sm leading-relaxed text-ink-secondary">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </div>
  );
}
