'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

type RevealHandler = (entry: IntersectionObserverEntry) => void;
let revealObserver: IntersectionObserver | null = null;
const revealHandlers = new WeakMap<Element, RevealHandler>();

function getRevealObserver() {
  if (revealObserver || typeof IntersectionObserver === 'undefined') {
    return revealObserver;
  }
  revealObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const cb = revealHandlers.get(entry.target);
        if (cb) cb(entry);
      }
    },
    { threshold: 0.06, rootMargin: '0px 0px -20px 0px' }
  );
  return revealObserver;
}

export function Reveal({
  children,
  delayMs = 0,
  className = '',
}: {
  children: ReactNode;
  delayMs?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const obs = getRevealObserver();
    if (!obs) return;

    revealHandlers.set(el, (entry) => {
      if (entry.isIntersecting) {
        if (delayMs > 0) {
          el.style.transitionDelay = `${delayMs}ms`;
        }
        el.classList.remove('r4-reveal-hidden');
        el.classList.add('r4-reveal-visible');
        obs.unobserve(el);
        revealHandlers.delete(el);
      } else if (entry.boundingClientRect.top > 0) {
        el.classList.add('r4-reveal-hidden');
      }
    });

    obs.observe(el);
    return () => {
      obs.unobserve(el);
      revealHandlers.delete(el);
    };
  }, [delayMs]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/**
 * Count-up numeric readout respecting prefers-reduced-motion.
 */
export function CountUpValue({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const singleNumMatch = /^(\d+)(.*)$/.exec(value.trim());
    if (!singleNumMatch) return;
    const target = Number(singleNumMatch[1]);
    const suffix = singleNumMatch[2] || '';
    if (!Number.isFinite(target) || target <= 1) return;

    let started = false;
    const obs = new IntersectionObserver(
      (entries) => {
        if (!started && entries.some((e) => e.isIntersecting)) {
          started = true;
          obs.disconnect();
          const duration = 650;
          const startTs = performance.now();
          const tick = (now: number) => {
            const progress = Math.min(1, (now - startTs) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.max(1, Math.round(eased * target));
            setDisplay(`${current}${suffix}`);
            if (progress < 1) requestAnimationFrame(tick);
            else setDisplay(value);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
    </span>
  );
}

