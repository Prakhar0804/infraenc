/**
 * Unified custom flat-geometric / isometric inline-SVG illustration suite.
 * Uses consistent stroke width (1.75), rounded joins/caps, and the Round 4 palette
 * (#071A33 dark navy, #0B2A52 deep card, #14B8D4 cyan, #F5A524 amber, #FFFFFF light).
 */

interface IllustrationProps {
  className?: string;
}

/** (1) Cost: stacked billing coins, spend bar columns, and downward savings arrow */
export function CostIllustration({ className = 'w-full h-auto' }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 260 176"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Chart grid frame */}
      <rect
        x="14"
        y="16"
        width="160"
        height="136"
        rx="16"
        fill="#0B2A52"
        stroke="#163A66"
        strokeWidth="1.75"
      />
      <path d="M32 52H156M32 84H156M32 116H156" stroke="#163A66" strokeWidth="1.5" strokeDasharray="4 4" />

      {/* Spend bars declining from wasted peak */}
      <rect x="38" y="42" width="22" height="86" rx="6" fill="#163A66" />
      <rect x="72" y="64" width="22" height="64" rx="6" fill="#14B8D4" fillOpacity="0.45" stroke="#14B8D4" strokeWidth="1.75" />
      <rect x="106" y="88" width="22" height="40" rx="6" fill="#14B8D4" />

      {/* Downward savings trend arrow */}
      <path
        d="M46 34L118 76L146 62"
        stroke="#F5A524"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M112 78L121 77L117 68"
        stroke="#F5A524"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Stacked isometric coins on right */}
      <g>
        <ellipse cx="204" cy="128" rx="34" ry="12" fill="#0B2A52" stroke="#14B8D4" strokeWidth="1.75" />
        <path d="M170 112V128C170 134.6 185.2 140 204 140C222.8 140 238 134.6 238 128V112" fill="#0B2A52" stroke="#14B8D4" strokeWidth="1.75" />
        <ellipse cx="204" cy="112" rx="34" ry="12" fill="#14B8D4" fillOpacity="0.22" stroke="#14B8D4" strokeWidth="1.75" />

        <path d="M170 94V110C170 116.6 185.2 122 204 122C222.8 122 238 116.6 238 110V94" fill="#071A33" stroke="#14B8D4" strokeWidth="1.75" />
        <ellipse cx="204" cy="94" rx="34" ry="12" fill="#14B8D4" stroke="#F8FAFC" strokeWidth="1.5" />

        <path d="M170 76V92C170 98.6 185.2 104 204 104C222.8 104 238 98.6 238 92V76" fill="#F5A524" stroke="#071A33" strokeWidth="1.75" />
        <ellipse cx="204" cy="76" rx="34" ry="12" fill="#F5A524" stroke="#071A33" strokeWidth="1.75" />
        <path d="M196 76H212M204 71V81" stroke="#071A33" strokeWidth="2" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/** (2) Backups: layered storage disks + shield + curved restore arrow */
export function BackupsIllustration({ className = 'w-full h-auto' }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 240 168"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Layered storage disks */}
      <path d="M36 108V128C36 135.7 64.6 142 100 142C135.4 142 164 135.7 164 128V108" fill="#EEF4FA" stroke="#071A33" strokeWidth="1.75" />
      <ellipse cx="100" cy="108" rx="64" ry="16" fill="#FFFFFF" stroke="#071A33" strokeWidth="1.75" />

      <path d="M36 78V98C36 105.7 64.6 112 100 112C135.4 112 164 105.7 164 98V78" fill="#EEF4FA" stroke="#071A33" strokeWidth="1.75" />
      <ellipse cx="100" cy="78" rx="64" ry="16" fill="#FFFFFF" stroke="#071A33" strokeWidth="1.75" />

      <path d="M36 48V68C36 75.7 64.6 82 100 82C135.4 82 164 75.7 164 68V48" fill="#E6F9FC" stroke="#071A33" strokeWidth="1.75" />
      <ellipse cx="100" cy="48" rx="64" ry="16" fill="#14B8D4" fillOpacity="0.22" stroke="#0A7C91" strokeWidth="1.75" />

      {/* Disk status indicators */}
      <circle cx="62" cy="96" r="4" fill="#14B8D4" />
      <circle cx="62" cy="126" r="4" fill="#F5A524" />
      <path d="M76 96H122M76 126H114" stroke="#071A33" strokeWidth="1.75" strokeLinecap="round" />

      {/* Curved restore verification arrow to standby disk */}
      <path
        d="M150 42C184 30 212 50 206 86C202 108 186 118 172 118"
        stroke="#0A7C91"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeDasharray="5 4"
      />
      <path
        d="M178 110L169 118L178 125"
        stroke="#0A7C91"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Verified snapshot shield */}
      <path
        d="M196 58L216 66V83C216 95 206.5 104 196 108C185.5 104 176 95 176 83V66L196 58Z"
        fill="#071A33"
        stroke="#14B8D4"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M188 83L193.5 88.5L204.5 76.5"
        stroke="#14B8D4"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** (3) Monitoring: telemetry dashboard window + pulse waveform + amber alert dot */
export function MonitoringIllustration({ className = 'w-full h-auto' }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 240 168"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Window shell */}
      <rect
        x="16"
        y="18"
        width="208"
        height="132"
        rx="16"
        fill="#FFFFFF"
        stroke="#071A33"
        strokeWidth="1.75"
      />
      {/* Top chrome bar */}
      <path d="M16 46H224" stroke="#DCE6F2" strokeWidth="1.75" />
      <circle cx="34" cy="32" r="4" fill="#071A33" />
      <circle cx="48" cy="32" r="4" fill="#14B8D4" />
      <circle cx="62" cy="32" r="4" fill="#F5A524" />
      <rect x="148" y="26" width="60" height="12" rx="6" fill="#EEF4FA" stroke="#DCE6F2" strokeWidth="1.25" />

      {/* Threshold horizontal baselines */}
      <path d="M32 76H208M32 106H208" stroke="#DCE6F2" strokeWidth="1.5" strokeDasharray="4 4" />

      {/* Telemetry pulse line */}
      <path
        d="M32 106H68L82 82L98 118L114 66L128 108L142 94L154 78L170 78H206"
        stroke="#0A7C91"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Alert dot + callout pill */}
      <circle cx="154" cy="78" r="11" fill="#F5A524" fillOpacity="0.25" />
      <circle cx="154" cy="78" r="5.5" fill="#F5A524" stroke="#071A33" strokeWidth="1.75" />

      {/* Bottom status metrics strip */}
      <rect x="32" y="122" width="52" height="14" rx="5" fill="#E6F9FC" stroke="#A5E8F5" strokeWidth="1.25" />
      <rect x="94" y="122" width="52" height="14" rx="5" fill="#FEF6E6" stroke="#FCDCA2" strokeWidth="1.25" />
      <rect x="156" y="122" width="52" height="14" rx="5" fill="#EEF4FA" stroke="#DCE6F2" strokeWidth="1.25" />
    </svg>
  );
}

/** (4) Reliability: three distributed server nodes across zones joined by lines */
export function ReliabilityIllustration({ className = 'w-full h-auto' }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 260 172"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Inter-zone routing lines */}
      <path
        d="M68 58L192 58M68 58L130 124M192 58L130 124"
        stroke="#071A33"
        strokeWidth="2"
        strokeDasharray="5 4"
        strokeLinecap="round"
      />
      <circle cx="130" cy="58" r="6" fill="#14B8D4" stroke="#071A33" strokeWidth="1.75" />

      {/* Node A (Zone 1) */}
      <g>
        <rect x="24" y="28" width="76" height="58" rx="14" fill="#FFFFFF" stroke="#071A33" strokeWidth="1.75" />
        <path d="M36 46H88M36 58H76" stroke="#071A33" strokeWidth="2" strokeLinecap="round" />
        <circle cx="42" cy="72" r="4" fill="#14B8D4" />
        <text x="52" y="75" fill="#071A33" fontSize="9" fontFamily="monospace" fontWeight="600">AZ-A</text>
      </g>

      {/* Node B (Zone 2) */}
      <g>
        <rect x="160" y="28" width="76" height="58" rx="14" fill="#FFFFFF" stroke="#071A33" strokeWidth="1.75" />
        <path d="M172 46H224M172 58H212" stroke="#071A33" strokeWidth="2" strokeLinecap="round" />
        <circle cx="178" cy="72" r="4" fill="#14B8D4" />
        <text x="188" y="75" fill="#071A33" fontSize="9" fontFamily="monospace" fontWeight="600">AZ-B</text>
      </g>

      {/* Node C (Primary DB Standby / Failover check) */}
      <g>
        <rect x="86" y="100" width="88" height="56" rx="14" fill="#071A33" stroke="#14B8D4" strokeWidth="1.75" />
        <path d="M100 120H160M100 132H144" stroke="#F8FAFC" strokeWidth="2" strokeLinecap="round" />
        <circle cx="156" cy="138" r="5" fill="#F5A524" />
        <text x="100" y="142" fill="#14B8D4" fontSize="9" fontFamily="monospace" fontWeight="600">SYNC OK</text>
      </g>
    </svg>
  );
}

/** (5) Cloud-network line art backdrop for dark Hero and Final CTA bands */
export function CloudNetworkBackdrop({ className = 'w-full h-full' }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 900 520"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Subtle architectural arcs & mesh */}
      <circle cx="640" cy="240" r="190" stroke="#163A66" strokeWidth="1.25" strokeDasharray="6 6" />
      <circle cx="640" cy="240" r="120" stroke="#163A66" strokeWidth="1.25" />
      <path
        d="M120 110L340 180L540 120L740 210L860 150M210 380L430 310L640 240L810 360"
        stroke="#163A66"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="340" cy="180" r="5" fill="#0B2A52" stroke="#14B8D4" strokeWidth="1.75" />
      <circle cx="540" cy="120" r="5" fill="#0B2A52" stroke="#14B8D4" strokeWidth="1.75" />
      <circle cx="640" cy="240" r="7" fill="#14B8D4" />
      <circle cx="430" cy="310" r="5" fill="#0B2A52" stroke="#F5A524" strokeWidth="1.75" />
      <circle cx="740" cy="210" r="5" fill="#0B2A52" stroke="#14B8D4" strokeWidth="1.75" />
    </svg>
  );
}

/** Security vault/read-only lock visual for /security */
export function SecurityVaultIllustration({ className = 'w-full h-auto' }: IllustrationProps) {
  return (
    <svg viewBox="0 0 280 200" fill="none" aria-hidden="true" className={className}>
      <rect x="20" y="20" width="240" height="160" rx="20" fill="#0B2A52" stroke="#163A66" strokeWidth="1.75" />
      <path d="M56 100H224" stroke="#163A66" strokeWidth="1.5" strokeDasharray="4 4" />
      {/* Left Client Node */}
      <rect x="38" y="66" width="66" height="68" rx="14" fill="#071A33" stroke="#14B8D4" strokeWidth="1.75" />
      <text x="52" y="96" fill="#F8FAFC" fontSize="10" fontFamily="monospace" fontWeight="600">CLIENT</text>
      <text x="52" y="112" fill="#14B8D4" fontSize="9" fontFamily="monospace">CLOUD</text>
      {/* Center Read-Only Lock Shield */}
      <circle cx="140" cy="100" r="24" fill="#14B8D4" />
      <rect x="131" y="98" width="18" height="14" rx="3" fill="#071A33" />
      <path d="M135 98V93C135 90.2 137.2 88 140 88C142.8 88 145 90.2 145 93V98" stroke="#071A33" strokeWidth="2" strokeLinecap="round" />
      {/* Right Inspection Node */}
      <rect x="176" y="66" width="66" height="68" rx="14" fill="#071A33" stroke="#F5A524" strokeWidth="1.75" />
      <text x="192" y="96" fill="#F8FAFC" fontSize="10" fontFamily="monospace" fontWeight="600">NDA</text>
      <text x="186" y="112" fill="#F5A524" fontSize="9" fontFamily="monospace">READ-ONLY</text>
      {/* Bottom expiry timeline */}
      <rect x="52" y="148" width="176" height="18" rx="9" fill="#071A33" stroke="#163A66" strokeWidth="1.5" />
      <circle cx="72" cy="157" r="4" fill="#14B8D4" />
      <text x="84" y="160" fill="#CBD5E1" fontSize="8.5" fontFamily="monospace">2D ACCESS DROP · 30D PURGE</text>
    </svg>
  );
}

/** Step-matched flat-geometric illustrations for the 6-step sticky story */
export function ProcessStepIllustration({
  step,
  className = 'w-28 h-20',
}: {
  step: number;
  className?: string;
}) {
  if (step === 1) {
    return (
      <svg viewBox="0 0 120 84" fill="none" aria-hidden="true" className={className}>
        <rect x="10" y="10" width="100" height="64" rx="12" fill="#071A33" stroke="#163A66" strokeWidth="1.75" />
        <path d="M26 30H94M26 44H74M26 58H58" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
        <circle cx="88" cy="54" r="10" fill="#14B8D4" />
        <path d="M84 54L87 57L93 50" stroke="#071A33" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (step === 2) {
    return (
      <svg viewBox="0 0 120 84" fill="none" aria-hidden="true" className={className}>
        <rect x="10" y="10" width="100" height="64" rx="12" fill="#071A33" stroke="#14B8D4" strokeWidth="1.75" />
        <rect x="44" y="38" width="32" height="24" rx="5" fill="#14B8D4" />
        <path d="M51 38V30C51 25 55 21 60 21C65 21 69 25 69 30V38" stroke="#F8FAFC" strokeWidth="2" strokeLinecap="round" />
        <circle cx="60" cy="50" r="3" fill="#071A33" />
      </svg>
    );
  }
  if (step === 3) {
    return (
      <svg viewBox="0 0 120 84" fill="none" aria-hidden="true" className={className}>
        <rect x="10" y="10" width="100" height="64" rx="12" fill="#071A33" stroke="#163A66" strokeWidth="1.75" />
        <rect x="24" y="42" width="14" height="22" rx="4" fill="#14B8D4" fillOpacity="0.5" />
        <rect x="44" y="30" width="14" height="34" rx="4" fill="#14B8D4" />
        <rect x="64" y="24" width="14" height="40" rx="4" fill="#F5A524" />
        <rect x="84" y="48" width="14" height="16" rx="4" fill="#14B8D4" />
      </svg>
    );
  }
  if (step === 4) {
    return (
      <svg viewBox="0 0 120 84" fill="none" aria-hidden="true" className={className}>
        <rect x="10" y="10" width="100" height="64" rx="12" fill="#071A33" stroke="#163A66" strokeWidth="1.75" />
        <path d="M22 46H42L50 30L60 58L70 36L78 46H98" stroke="#14B8D4" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="70" cy="36" r="4.5" fill="#F5A524" />
      </svg>
    );
  }
  if (step === 5) {
    return (
      <svg viewBox="0 0 120 84" fill="none" aria-hidden="true" className={className}>
        <rect x="18" y="12" width="60" height="60" rx="10" fill="#071A33" stroke="#14B8D4" strokeWidth="1.75" />
        <path d="M30 28H64M30 42H64M30 56H52" stroke="#F8FAFC" strokeWidth="2" strokeLinecap="round" />
        <rect x="66" y="24" width="38" height="44" rx="8" fill="#F5A524" />
        <text x="74" y="50" fill="#071A33" fontSize="12" fontFamily="monospace" fontWeight="700">PDF</text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 84" fill="none" aria-hidden="true" className={className}>
      <rect x="10" y="10" width="100" height="64" rx="12" fill="#071A33" stroke="#163A66" strokeWidth="1.75" />
      <circle cx="42" cy="42" r="14" fill="#14B8D4" fillOpacity="0.2" stroke="#14B8D4" strokeWidth="1.75" />
      <circle cx="78" cy="42" r="14" fill="#F5A524" fillOpacity="0.25" stroke="#F5A524" strokeWidth="1.75" />
      <path d="M56 42H64" stroke="#F8FAFC" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

