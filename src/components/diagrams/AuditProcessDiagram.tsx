export function AuditProcessDiagram() {
  const steps = [
    { num: '01', title: 'Scope & NDA', sub: 'Day 0' },
    { num: '02', title: 'Read-only access', sub: 'Day 1' },
    { num: '03', title: 'Technical audit', sub: 'Days 2–7' },
    { num: '04', title: 'Report & call', sub: 'Days 8–10' },
  ];

  return (
    <figure className="rounded-[6px] border border-hairline bg-elevated p-5 sm:p-6">
      <figcaption className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3">
        <span className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
          Diagram 01 · 4-Step Audit Sequence (5–10 Working Days)
        </span>
        <span className="font-mono text-xs text-accent">Zero production changes</span>
      </figcaption>

      <svg
        viewBox="0 0 820 120"
        role="img"
        aria-label="Four-step audit process: Scope and NDA, Read-only access, Technical audit, Report and call"
        className="h-auto w-full"
      >
        <line x1="80" y1="54" x2="740" y2="54" stroke="#C8C2B4" strokeWidth="1.5" />

        {steps.map((step, i) => {
          const cx = 104 + i * 204;
          const isAccent = i === 1 || i === 3;
          return (
            <g key={step.num}>
              <rect
                x={cx - 86}
                y="18"
                width="172"
                height="72"
                rx="4"
                fill="#FAF9F5"
                stroke={isAccent ? '#0E7C66' : '#C8C2B4'}
                strokeWidth={isAccent ? '1.5' : '1'}
              />
              <text
                x={cx - 70}
                y="40"
                fill={isAccent ? '#0E7C66' : '#616773'}
                fontSize="11"
                fontFamily="var(--font-jetbrains-mono), monospace"
                fontWeight="500"
              >
                {step.num}
              </text>
              <text
                x={cx - 70}
                y="60"
                fill="#14171F"
                fontSize="13.5"
                fontFamily="var(--font-inter-tight), sans-serif"
                fontWeight="600"
              >
                {step.title}
              </text>
              <text
                x={cx - 70}
                y="77"
                fill="#616773"
                fontSize="11"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                {step.sub}
              </text>

              {i < steps.length - 1 && (
                <path
                  d={`M ${cx + 90} 54 L ${cx + 114} 54 M ${cx + 109} 49 L ${cx + 115} 54 L ${cx + 109} 59`}
                  fill="none"
                  stroke="#0E7C66"
                  strokeWidth="1.5"
                />
              )}
            </g>
          );
        })}
      </svg>
    </figure>
  );
}
