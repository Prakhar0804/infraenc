export function AuditProcessDiagram() {
  const steps = [
    { num: '01', title: 'Scope & NDA', sub: 'Day 0' },
    { num: '02', title: 'Read-only access', sub: 'Day 1' },
    { num: '03', title: 'Technical review', sub: 'Days 2–7' },
    { num: '04', title: 'Report & call', sub: 'Days 8–10' },
  ];

  return (
    <figure className="rounded-[12px] border border-hairline bg-white p-5 sm:p-6">
      <figcaption className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3">
        <span className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
          Diagram 01 · 4-Step Audit Sequence (5–10 Working Days)
        </span>
        <span className="font-mono text-xs font-medium text-accent-text">
          Zero production changes
        </span>
      </figcaption>

      <svg
        viewBox="0 0 820 120"
        role="img"
        aria-label="Four-step audit process: Scope and NDA, Read-only access, Technical review, Report and call"
        className="h-auto w-full"
      >
        <line x1="80" y1="54" x2="740" y2="54" stroke="#CBD5E1" strokeWidth="1.5" />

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
                rx="8"
                fill="#F4F7FA"
                stroke={isAccent ? '#0A8FA8' : '#CBD5E1'}
                strokeWidth={isAccent ? '1.6' : '1'}
              />
              <text
                x={cx - 70}
                y="40"
                fill={isAccent ? '#076E82' : '#526173'}
                fontSize="11"
                fontFamily="var(--font-jetbrains-mono), monospace"
                fontWeight="500"
              >
                {step.num}
              </text>
              <text
                x={cx - 70}
                y="60"
                fill="#0B1F3A"
                fontSize="13.5"
                fontFamily="var(--font-jakarta), sans-serif"
                fontWeight="600"
              >
                {step.title}
              </text>
              <text
                x={cx - 70}
                y="77"
                fill="#526173"
                fontSize="11"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                {step.sub}
              </text>

              {i < steps.length - 1 && (
                <path
                  d={`M ${cx + 90} 54 L ${cx + 114} 54 M ${cx + 109} 49 L ${cx + 115} 54 L ${cx + 109} 59`}
                  fill="none"
                  stroke="#0A8FA8"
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
