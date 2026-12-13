export function ReadOnlyAccessDiagram({ light = false }: { light?: boolean }) {
  return (
    <figure
      className={`rounded-[12px] border p-5 sm:p-6 ${
        light
          ? 'border-hairline bg-soft'
          : 'border-border-dark bg-navy-surface'
      }`}
    >
      <figcaption
        className={`mb-4 flex flex-wrap items-center justify-between gap-2 border-b pb-3 ${
          light ? 'border-hairline' : 'border-border-dark'
        }`}
      >
        <span
          className={`font-mono text-xs font-medium uppercase tracking-[0.08em] ${
            light ? 'text-ink-muted' : 'text-ink-on-dark-muted'
          }`}
        >
          Read-Only Access Boundary
        </span>
        <span
          className={`font-mono text-xs font-medium ${
            light ? 'text-accent-text' : 'text-[#38BDF8]'
          }`}
        >
          No write paths
        </span>
      </figcaption>

      <svg
        viewBox="0 0 840 205"
        role="img"
        aria-label="Read-only IAM access boundary between client AWS, Azure, or GCP account and InfraEnc specialists under NDA"
        className="h-auto w-full"
      >
        {/* Client environment */}
        <rect
          x="16"
          y="18"
          width="240"
          height="136"
          rx="10"
          fill="#0B1F3A"
          stroke="#1E3A5F"
          strokeWidth="1.2"
        />
        <text
          x="32"
          y="44"
          fill="#94A3B8"
          fontSize="10"
          fontFamily="var(--font-jetbrains-mono), monospace"
        >
          YOUR CLOUD ACCOUNT
        </text>
        <text
          x="32"
          y="69"
          fill="#F8FAFC"
          fontSize="14"
          fontFamily="var(--font-jakarta), sans-serif"
          fontWeight="600"
        >
          AWS / Azure / GCP
        </text>
        <text
          x="32"
          y="93"
          fill="#CBD5E1"
          fontSize="11.5"
          fontFamily="var(--font-inter), sans-serif"
        >
          • Config &amp; topology
        </text>
        <text
          x="32"
          y="113"
          fill="#CBD5E1"
          fontSize="11.5"
          fontFamily="var(--font-inter), sans-serif"
        >
          • Billing &amp; usage metrics
        </text>
        <text
          x="32"
          y="133"
          fill="#CBD5E1"
          fontSize="11.5"
          fontFamily="var(--font-inter), sans-serif"
        >
          • Backups &amp; alert rules
        </text>

        {/* Read-only gate */}
        <rect
          x="306"
          y="40"
          width="210"
          height="92"
          rx="10"
          fill="#092E42"
          stroke="#0A8FA8"
          strokeWidth="1.5"
        />
        <text
          x="322"
          y="64"
          fill="#38BDF8"
          fontSize="10"
          fontFamily="var(--font-jetbrains-mono), monospace"
        >
          READ-ONLY ROLE
        </text>
        <text
          x="322"
          y="88"
          fill="#F8FAFC"
          fontSize="12"
          fontFamily="var(--font-jetbrains-mono), monospace"
        >
          AWS: ReadOnlyAccess
        </text>
        <text
          x="322"
          y="108"
          fill="#CBD5E1"
          fontSize="11"
          fontFamily="var(--font-jetbrains-mono), monospace"
        >
          Azure Reader / GCP Viewer
        </text>

        <path
          d="M 258 86 L 302 86 M 295 81 L 302 86 L 295 91"
          fill="none"
          stroke="#0A8FA8"
          strokeWidth="1.5"
        />
        <path
          d="M 518 86 L 562 86 M 555 81 L 562 86 L 555 91"
          fill="none"
          stroke="#0A8FA8"
          strokeWidth="1.5"
        />

        {/* InfraEnc review */}
        <rect
          x="566"
          y="18"
          width="258"
          height="136"
          rx="10"
          fill="#0B1F3A"
          stroke="#1E3A5F"
          strokeWidth="1.2"
        />
        <text
          x="582"
          y="44"
          fill="#94A3B8"
          fontSize="10"
          fontFamily="var(--font-jetbrains-mono), monospace"
        >
          INFRAENC REVIEW (NDA)
        </text>
        <text
          x="582"
          y="69"
          fill="#F8FAFC"
          fontSize="14"
          fontFamily="var(--font-jakarta), sans-serif"
          fontWeight="600"
        >
          Specialist + Founder QA
        </text>
        <text
          x="582"
          y="93"
          fill="#CBD5E1"
          fontSize="11.5"
          fontFamily="var(--font-inter), sans-serif"
        >
          • Automated + manual audit
        </text>
        <text
          x="582"
          y="113"
          fill="#CBD5E1"
          fontSize="11.5"
          fontFamily="var(--font-inter), sans-serif"
        >
          • 5-part report &amp; roadmap
        </text>
        <text
          x="582"
          y="133"
          fill="#38BDF8"
          fontSize="11.5"
          fontFamily="var(--font-inter), sans-serif"
        >
          • Access removed in 2 days
        </text>

        <text
          x="16"
          y="184"
          fill={light ? '#475569' : '#CBD5E1'}
          fontSize="11"
          fontFamily="var(--font-jetbrains-mono), monospace"
        >
          NDA &amp; Scope → Read-Only Audit (5–10d) → Access Removed (2d) → Data Deleted (30d)
        </text>
      </svg>
    </figure>
  );
}
