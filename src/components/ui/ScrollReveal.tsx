'use client';

import { useEffect, useRef, type ReactNode } from 'react';

type RevealHandler = (entry: IntersectionObserverEntry) => void;

let sharedObserver: IntersectionObserver | null = null;
const handlers = new WeakMap<Element, RevealHandler>();

function getObserver() {
  if (sharedObserver || typeof IntersectionObserver === 'undefined') {
    return sharedObserver;
  }
  sharedObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const handler = handlers.get(entry.target);
        if (handler) handler(entry);
      }
    },
    { threshold: 0.05, rootMargin: '0px 0px -16px 0px' }
  );
  return sharedObserver;
}

export function ScrollReveal({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observer = getObserver();
    if (!observer) return;

    handlers.set(el, (entry) => {
      if (entry.isIntersecting) {
        el.classList.remove('reveal-hidden');
        el.classList.add('reveal-visible');
        observer.unobserve(el);
        handlers.delete(el);
      } else if (entry.boundingClientRect.top > 0) {
        el.classList.add('reveal-hidden');
      }
    });

    observer.observe(el);
    return () => {
      observer.unobserve(el);
      handlers.delete(el);
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
