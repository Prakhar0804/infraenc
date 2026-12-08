import type { ReactNode } from 'react';

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  dark?: boolean;
  noBorder?: boolean;
}

export function Section({
  children,
  className = '',
  id,
  dark = false,
  noBorder = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`${
        dark
          ? 'bg-dark text-ink-on-dark border-border-dark'
          : 'bg-paper text-ink border-hairline'
      } ${noBorder ? '' : 'border-b'} ${className}`}
    >
      <div className="mx-auto max-w-[1200px] px-5 py-14 sm:px-8 sm:py-20 lg:px-12">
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
      className={`font-mono text-xs font-medium uppercase tracking-[0.08em] ${
        dark ? 'text-ink-on-dark-muted' : 'text-ink-muted'
      }`}
    >
      {children}
    </p>
  );
}

