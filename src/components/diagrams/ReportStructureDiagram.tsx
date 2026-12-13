export function ReportStructureDiagram() {
  const parts = [
    { num: '01', name: 'Executive Summary', note: 'Founder brief' },
    { num: '02', name: 'Risk Matrix', note: 'Likelihood × impact' },
    { num: '03', name: 'Detailed Findings', note: 'Severity + resource' },
    { num: '04', name: 'Cost Savings Map', note: 'Safe cuts by effort' },
    { num: '05', name: '30/60/90 Roadmap', note: 'Action plan + call' },
  ];

  return (
    <figure className="rounded-[6px] border border-hairline bg-elevated p-5 sm:p-6">
      <figcaption className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3">
        <span className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-muted">
          Diagram 03 · Inside Every Audit Report
        </span>
        <span className="font-mono text-xs text-ink-secondary">
          5 structured sections
        </span>
      </figcaption>

      <svg
        viewBox="0 0 860 130"
        role="img"
        aria-label="Structure of the InfraEnc audit report across 5 sections"
        className="h-auto w-full"
      >
        <line x1="60" y1="62" x2="800" y2="62" stroke="#C8C2B4" strokeWidth="1.2" />
        {parts.map((part, idx) => {
          const x = 16 + idx * 170;
          return (
            <g key={part.num}>
              <rect
                x={x}
                y="22"
                width="150"
                height="80"
                rx="4"
                fill="#FAF9F5"
                stroke={idx === 4 ? '#0E7C66' : '#C8C2B4'}
                strokeWidth={idx === 4 ? '1.5' : '1'}
              />
              <text
                x={x + 14}
                y="44"
                fill="#0E7C66"
                fontSize="11"
                fontFamily="var(--font-jetbrains-mono), monospace"
                fontWeight="500"
              >
                SEC {part.num}
              </text>
              <text
                x={x + 14}
                y="65"
                fill="#14171F"
                fontSize="12.5"
                fontFamily="var(--font-inter-tight), sans-serif"
                fontWeight="600"
              >
                {part.name}
              </text>
              <text
                x={x + 14}
                y="84"
                fill="#616773"
                fontSize="10.5"
                fontFamily="var(--font-inter-tight), sans-serif"
              >
                {part.note}
              </text>
            </g>
          );
        })}
      </svg>
    </figure>
  );
}
