import type { ReactNode } from 'react';

export type BandTone = 'dark' | 'deep' | 'light' | 'tinted' | 'accent';

const TONE_MAP: Record<BandTone, string> = {
  dark: 'bg-dark text-ink-on-dark',
  deep: 'bg-deep text-ink-on-dark',
  light: 'bg-light text-ink-body',
  tinted: 'bg-tinted text-ink-body',
  accent: 'bg-cyan text-ink',
};

export function Band({
  children,
  tone = 'light',
  id,
  className = '',
  innerClassName = '',
}: {
  children: ReactNode;
  tone?: BandTone;
  id?: string;
  className?: string;
  innerClassName?: string;
}) {
  return (
    <section id={id} className={`${TONE_MAP[tone]} ${className}`}>
      <div
        className={`mx-auto max-w-[1240px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24 ${innerClassName}`}
      >
        {children}
      </div>
    </section>
  );
}

/**
 * Compatibility band wrapper for untouched /admin and /legal pages.
 */
export function Section({
  children,
  tone,
  id,
  className = '',
}: {
  children: ReactNode;
  tone?: 'white' | 'soft' | 'navy' | BandTone;
  dark?: boolean;
  noBorder?: boolean;
  id?: string;
  className?: string;
}) {
  const mappedTone: BandTone =
    tone === 'white'
      ? 'light'
      : tone === 'soft'
        ? 'tinted'
        : tone === 'navy'
          ? 'dark'
          : (tone ?? 'light');
  return (
    <Band tone={mappedTone} id={id} className={className}>
      {children}
    </Band>
  );
}

export function Eyebrow({
  children,
  on = 'light',
  className = '',
}: {
  children: ReactNode;
  on?: 'light' | 'dark' | 'accent' | 'amber';
  className?: string;
}) {
  const color =
    on === 'dark'
      ? 'text-cyan'
      : on === 'accent'
        ? 'text-dark'
        : on === 'amber'
          ? 'text-amber-ink'
          : 'text-cyan-ink';

  return (
    <p
      className={`font-mono text-[12px] font-medium uppercase tracking-[0.14em] ${color} ${className}`}
    >
      {children}
    </p>
  );
}
