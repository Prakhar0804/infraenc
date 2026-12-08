export function ReadOnlyAccessDiagram() {
  return (
    <figure className="rounded-[6px] border border-border-dark bg-dark-surface p-5 sm:p-7">
      <figcaption className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-border-dark pb-3">
        <span className="font-mono text-xs font-medium uppercase tracking-[0.08em] text-ink-on-dark-muted">
          Diagram 02 · Read-Only Boundary &amp; Data Lifecycle
        </span>
        <span className="font-mono text-xs text-[#54C2AA]">
          No write / mutating permissions
        </span>
      </figcaption>

      <svg
        viewBox="0 0 840 210"
        role="img"
        aria-label="Read-only access boundary showing AWS, Azure, or GCP accounts granting read-only IAM roles to InfraEnc specialists under NDA, with zero write paths"
        className="h-auto w-full"
      >
        {/* Client environment box */}
        <rect
          x="16"
          y="20"
          width="240"
          height="140"
          rx="5"
          fill="#101418"
          stroke="#2E3742"
          strokeWidth="1.2"
        />
        <text
          x="32"
          y="46"
          fill="#A7AFB9"
          fontSize="10.5"
          fontFamily="var(--font-jetbrains-mono), monospace"
        >
          YOUR CLOUD ACCOUNT
        </text>
        <text
          x="32"
          y="72"
          fill="#F4F2EC"
          fontSize="14"
          fontFamily="var(--font-inter-tight), sans-serif"
          fontWeight="600"
        >
          AWS / Azure / GCP
        </text>
        <text
          x="32"
          y="96"
          fill="#A7AFB9"
          fontSize="11.5"
          fontFamily="var(--font-inter-tight), sans-serif"
        >
          • Production &amp; staging config
        </text>
        <text
          x="32"
          y="116"
          fill="#A7AFB9"
          fontSize="11.5"
          fontFamily="var(--font-inter-tight), sans-serif"
        >
          • Billing &amp; utilisation metrics
        </text>
        <text
          x="32"
          y="136"
          fill="#A7AFB9"
          fontSize="11.5"
          fontFamily="var(--font-inter-tight), sans-serif"
        >
          • Backup &amp; alert definitions
        </text>

        {/* Read-only gate */}
        <rect
          x="306"
          y="44"
          width="210"
          height="92"
          rx="5"
          fill="#132521"
          stroke="#0E7C66"
          strokeWidth="1.5"
        />
        <text
          x="322"
          y="68"
          fill="#54C2AA"
          fontSize="10.5"
          fontFamily="var(--font-jetbrains-mono), monospace"
        >
          IAM BOUNDARY (READ-ONLY)
        </text>
        <text
          x="322"
          y="92"
          fill="#F4F2EC"
          fontSize="12.5"
          fontFamily="var(--font-jetbrains-mono), monospace"
        >
          AWS: ReadOnlyAccess
        </text>
        <text
          x="322"
          y="112"
          fill="#A7AFB9"
          fontSize="11.5"
          fontFamily="var(--font-jetbrains-mono), monospace"
        >
          Azure Reader / GCP Viewer
        </text>

        {/* Arrow client -> boundary */}
        <path
          d="M 258 90 L 302 90 M 295 85 L 302 90 L 295 95"
          fill="none"
          stroke="#54C2AA"
          strokeWidth="1.5"
        />

        {/* Arrow boundary -> InfraEnc */}
        <path
          d="M 518 90 L 562 90 M 555 85 L 562 90 L 555 95"
          fill="none"
          stroke="#54C2AA"
          strokeWidth="1.5"
        />

        {/* InfraEnc review box */}
        <rect
          x="566"
          y="20"
          width="258"
          height="140"
          rx="5"
          fill="#101418"
          stroke="#2E3742"
          strokeWidth="1.2"
        />
        <text
          x="582"
          y="46"
          fill="#A7AFB9"
          fontSize="10.5"
          fontFamily="var(--font-jetbrains-mono), monospace"
        >
          INFRAENC REVIEW (UNDER NDA)
        </text>
        <text
          x="582"
          y="72"
          fill="#F4F2EC"
          fontSize="14"
          fontFamily="var(--font-inter-tight), sans-serif"
          fontWeight="600"
        >
          Specialist + Founder QA
        </text>
        <text
          x="582"
          y="96"
          fill="#A7AFB9"
          fontSize="11.5"
          fontFamily="var(--font-inter-tight), sans-serif"
        >
          • Manual + read-only checks
        </text>
        <text
          x="582"
          y="116"
          fill="#A7AFB9"
          fontSize="11.5"
          fontFamily="var(--font-inter-tight), sans-serif"
        >
          • Written report &amp; roadmap
        </text>
        <text
          x="582"
          y="136"
          fill="#54C2AA"
          fontSize="11.5"
          fontFamily="var(--font-inter-tight), sans-serif"
        >
          • No write path back to prod
        </text>

        {/* Bottom footer bar */}
        <text
          x="16"
          y="190"
          fill="#A7AFB9"
          fontSize="11.5"
          fontFamily="var(--font-jetbrains-mono), monospace"
        >
          T+0 NDA &amp; Scope  →  T+5..10d Report Delivered  →  T+2d Access Removed  →  T+30d Data Deleted
        </text>
      </svg>
    </figure>
  );
}

