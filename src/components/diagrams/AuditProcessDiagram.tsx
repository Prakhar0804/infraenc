export function AuditProcessDiagram() {
  const steps = [
    { num: '01', title: 'Scope & NDA', sub: 'Day 0' },
    { num: '02', title: 'Read-only access', sub: 'Day 1' },
    { num: '03', title: 'Technical review', sub: 'Days 2–6' },
    { num: '04', title: 'Written report', sub: 'Days 6–8' },
    { num: '05', title: 'Walkthrough & revoke', sub: 'Days 8–10' },
  ];

  return (
    <figure className="rounded-[6px] border border-hairline bg-elevated p-5 sm:p-7">
      <figcaption className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3">
        <span className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
          Diagram 01 · Standard 5–10 Working Day Audit Sequence
        </span>
        <span className="font-mono text-xs text-accent">Zero production changes</span>
      </figcaption>

      <svg
        viewBox="0 0 880 150"
        role="img"
        aria-label="Five-step audit process from Scope and NDA to Written report and access revocation over 5 to 10 working days"
        className="h-auto w-full"
      >
        {/* Horizontal spine */}
        <line
          x1="70"
          y1="52"
          x2="810"
          y2="52"
          stroke="#C8C2B4"
          strokeWidth="1.5"
        />

        {steps.map((step, i) => {
          const cx = 90 + i * 175;
          const isAccent = i === 1 || i === 4;
          return (
            <g key={step.num}>
              <rect
                x={cx - 72}
                y="18"
                width="144"
                height="68"
                rx="4"
                fill="#FAF9F5"
                stroke={isAccent ? '#0E7C66' : '#C8C2B4'}
                strokeWidth={isAccent ? '1.5' : '1'}
              />
              <text
                x={cx - 58}
                y="39"
                fill={isAccent ? '#0E7C66' : '#616773'}
                fontSize="11"
                fontFamily="var(--font-jetbrains-mono), monospace"
                fontWeight="500"
              >
                {step.num}
              </text>
              <text
                x={cx - 58}
                y="59"
                fill="#14171F"
                fontSize="13"
                fontFamily="var(--font-inter-tight), sans-serif"
                fontWeight="600"
              >
                {step.title}
              </text>
              <text
                x={cx - 58}
                y="75"
                fill="#616773"
                fontSize="11"
                fontFamily="var(--font-jetbrains-mono), monospace"
              >
                {step.sub}
              </text>

              {i < steps.length - 1 && (
                <path
                  d={`M ${cx + 76} 52 L ${cx + 96} 52 M ${cx + 91} 47 L ${cx + 97} 52 L ${cx + 91} 57`}
                  fill="none"
                  stroke="#0E7C66"
                  strokeWidth="1.5"
                />
              )}
            </g>
          );
        })}

        <line x1="18" y1="112" x2="862" y2="112" stroke="#E3DFD6" strokeWidth="1" />
        <text
          x="18"
          y="133"
          fill="#4A505C"
          fontSize="11.5"
          fontFamily="var(--font-inter-tight), sans-serif"
        >
          Access removed within 2 days of delivery · Working notes &amp; metadata deleted within 30 days
        </text>
      </svg>
    </figure>
  );
}

