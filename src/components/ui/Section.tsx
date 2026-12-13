import type { ReactNode } from 'react';

type SectionTone = 'white' | 'soft' | 'navy';

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  tone?: SectionTone;
  dark?: boolean;
  noBorder?: boolean;
}

export function Section({
  children,
  className = '',
  id,
  tone,
  dark = false,
  noBorder = false,
}: SectionProps) {
  const resolvedTone: SectionTone = tone ?? (dark ? 'navy' : 'white');

  const toneClasses: Record<SectionTone, string> = {
    white: 'bg-white text-ink-body border-hairline',
    soft: 'bg-soft text-ink-body border-hairline',
    navy: 'bg-navy text-ink-on-dark border-border-dark',
  };

  return (
    <section
      id={id}
      className={`${toneClasses[resolvedTone]} ${noBorder ? '' : 'border-b'} ${className}`}
    >
      <div className="mx-auto max-w-[1200px] px-5 py-14 sm:px-8 sm:py-18 lg:px-12">
        {children}
      </div>
    </section>
  );
}

export function Eyebrow({
  children,
  dark = false,
}: {
  children: ReactNode;
  dark?: boolean;
}) {
  return (
    <p
      className={`font-mono text-[11px] font-medium uppercase tracking-[0.1em] ${
        dark ? 'text-[#38BDF8]' : 'text-accent-text'
      }`}
    >
      {children}
    </p>
  );
}
