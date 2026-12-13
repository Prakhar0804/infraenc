'use client';

import { useEffect, useState } from 'react';

export function StickyStepRail({
  steps,
}: {
  steps: { num: string; rail: string }[];
}) {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const nodes = steps.map((_, idx) =>
      document.getElementById(`audit-story-step-${idx}`)
    );
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-step-idx'));
            if (!Number.isNaN(idx)) setActiveStep(idx);
          }
        }
      },
      { threshold: 0.45, rootMargin: '-18% 0px -38% 0px' }
    );
    nodes.forEach((n) => {
      if (n) obs.observe(n);
    });
    return () => obs.disconnect();
  }, [steps]);

  return (
    <ol className="mt-7 hidden space-y-2 lg:block">
      {steps.map((st, i) => {
        const active = i === activeStep;
        return (
          <li
            key={st.num}
            className={`flex items-center gap-3 rounded-[10px] px-3 py-2 text-xs transition-colors ${
              active
                ? 'bg-dark-card font-semibold text-white'
                : 'text-ink-on-dark-muted'
            }`}
          >
            <span
              className={`font-mono ${active ? 'text-cyan' : 'text-ink-on-dark-muted'}`}
            >
              {st.num}
            </span>
            <span>{st.rail}</span>
          </li>
        );
      })}
    </ol>
  );
}

