'use client';

import { useState } from 'react';

type PillarKey = 'cost' | 'backups' | 'monitoring' | 'reliability';

interface InspectionPin {
  key: PillarKey;
  label: string;
  targetNode: 'compute' | 'db' | 'storage' | 'alerts';
  tag: string;
  headline: string;
  detail: string;
  severityColor: string;
}

const PINS: InspectionPin[] = [
  {
    key: 'cost',
    label: '01 Cost',
    targetNode: 'compute',
    tag: 'COST WASTE · SAMPLE',
    headline: 'Idle staging + orphaned disks',
    detail: '24/7 staging at 3% CPU, unattached volumes, unused static IPs.',
    severityColor: '#D97706',
  },
  {
    key: 'backups',
    label: '02 Backups',
    targetNode: 'storage',
    tag: 'BACKUPS · SAMPLE',
    headline: 'Snapshots never restore-tested',
    detail: '7-day retention only; deletion protection off.',
    severityColor: '#DC2626',
  },
  {
    key: 'monitoring',
    label: '03 Alerts',
    targetNode: 'alerts',
    tag: 'ALERTS · SAMPLE',
    headline: 'Missing disk & pool alarms',
    detail: 'CPU alerts set, but no DB disk or 5xx alarms.',
    severityColor: '#DC2626',
  },
  {
    key: 'reliability',
    label: '04 Uptime',
    targetNode: 'db',
    tag: 'RELIABILITY · SAMPLE',
    headline: 'Single-AZ primary database',
    detail: 'No standby zone and shallow port-only LB checks.',
    severityColor: '#D97706',
  },
];

export function HeroTopologyCard() {
  const [activeKey, setActiveKey] = useState<PillarKey>('cost');
  const activePin = PINS.find((p) => p.key === activeKey) ?? PINS[0];

  const isHighlighted = (node: InspectionPin['targetNode']) =>
    activePin.targetNode === node;

  return (
    <div className="overflow-hidden rounded-[6px] border border-border-dark bg-dark text-ink-on-dark">
      {/* Top window bar */}
      <div className="flex items-center justify-between border-b border-border-dark bg-dark-surface px-4 py-2.5">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.06em] text-ink-on-dark-muted">
          <span className="inline-block h-2 w-2 rounded-full bg-[#0E7C66]" />
          <span>Cloud Topology Inspector</span>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#54C2AA]">
          Read-Only · Illustrative
        </span>
      </div>

      {/* Interactive pillar tabs */}
      <div
        role="tablist"
        aria-label="Inspect audit pillar on cloud topology"
        className="grid grid-cols-4 border-b border-border-dark bg-dark-surface/60"
      >
        {PINS.map((pin) => {
          const selected = pin.key === activeKey;
          return (
            <button
              key={pin.key}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActiveKey(pin.key)}
              className={`whitespace-nowrap border-r border-border-dark px-1.5 py-2.5 text-center font-mono text-[10px] sm:px-2 sm:text-[11px] transition-colors last:border-r-0 ${
                selected
                  ? 'bg-[#132521] font-medium text-[#54C2AA]'
                  : 'text-ink-on-dark-muted hover:bg-dark-surface hover:text-ink-on-dark'
              }`}
            >
              {pin.label}
            </button>
          );
        })}
      </div>

      {/* Architectural SVG topology schematic */}
      <div className="bg-blueprint-grid-dark px-4 py-5">
        <svg
          viewBox="0 0 460 190"
          role="img"
          aria-label="Illustrative cloud architecture showing Ingress, Compute, Primary Database, and Backups and Alerts inspection points"
          className="h-auto w-full"
        >
          {/* Ingress / Edge */}
          <rect
            x="16"
            y="66"
            width="92"
            height="56"
            rx="4"
            fill="#14191F"
            stroke="#2E3742"
            strokeWidth="1"
          />
          <text
            x="26"
            y="88"
            fill="#A7AFB9"
            fontSize="9"
            fontFamily="var(--font-jetbrains-mono), monospace"
          >
            INGRESS
          </text>
          <text
            x="26"
            y="107"
            fill="#F4F2EC"
            fontSize="11.5"
            fontFamily="var(--font-inter-tight), sans-serif"
            fontWeight="500"
          >
            VPC / ALB
          </text>

          {/* Connector Ingress -> Compute */}
          <line x1="108" y1="94" x2="146" y2="94" stroke="#394452" strokeWidth="1.5" />

          {/* Compute Cluster */}
          <rect
            x="146"
            y="50"
            width="124"
            height="88"
            rx="4"
            fill={isHighlighted('compute') ? '#132521' : '#14191F'}
            stroke={isHighlighted('compute') ? '#54C2AA' : '#2E3742'}
            strokeWidth={isHighlighted('compute') ? '1.6' : '1'}
          />
          <text
            x="158"
            y="72"
            fill={isHighlighted('compute') ? '#54C2AA' : '#A7AFB9'}
            fontSize="9"
            fontFamily="var(--font-jetbrains-mono), monospace"
          >
            COMPUTE
          </text>
          <text
            x="158"
            y="92"
            fill="#F4F2EC"
            fontSize="12"
            fontFamily="var(--font-inter-tight), sans-serif"
            fontWeight="600"
          >
            App &amp; Workers
          </text>
          <text
            x="158"
            y="111"
            fill="#A7AFB9"
            fontSize="9.5"
            fontFamily="var(--font-jetbrains-mono), monospace"
          >
            EC2 · ECS · GKE
          </text>
          {isHighlighted('compute') && (
            <circle cx="256" cy="64" r="4" fill={activePin.severityColor} />
          )}

          {/* Connectors Compute -> DB and Compute -> Alerts */}
          <path
            d="M 270 78 L 314 54"
            fill="none"
            stroke="#394452"
            strokeWidth="1.5"
          />
          <path
            d="M 270 112 L 314 134"
            fill="none"
            stroke="#394452"
            strokeWidth="1.5"
          />

          {/* Primary Database */}
          <rect
            x="314"
            y="18"
            width="130"
            height="68"
            rx="4"
            fill={
              isHighlighted('db') || isHighlighted('storage')
                ? '#132521'
                : '#14191F'
            }
            stroke={
              isHighlighted('db') || isHighlighted('storage')
                ? '#54C2AA'
                : '#2E3742'
            }
            strokeWidth={
              isHighlighted('db') || isHighlighted('storage') ? '1.6' : '1'
            }
          />
          <text
            x="326"
            y="38"
            fill={
              isHighlighted('db') || isHighlighted('storage')
                ? '#54C2AA'
                : '#A7AFB9'
            }
            fontSize="9"
            fontFamily="var(--font-jetbrains-mono), monospace"
          >
            DATA &amp; BACKUPS
          </text>
          <text
            x="326"
            y="57"
            fill="#F4F2EC"
            fontSize="11.5"
            fontFamily="var(--font-inter-tight), sans-serif"
            fontWeight="600"
          >
            Primary DB
          </text>
          <text
            x="326"
            y="74"
            fill="#A7AFB9"
            fontSize="9.5"
            fontFamily="var(--font-jetbrains-mono), monospace"
          >
            RDS · Cloud SQL
          </text>
          {(isHighlighted('db') || isHighlighted('storage')) && (
            <circle cx="430" cy="32" r="4" fill={activePin.severityColor} />
          )}

          {/* Monitoring & Alerts */}
          <rect
            x="314"
            y="104"
            width="130"
            height="68"
            rx="4"
            fill={isHighlighted('alerts') ? '#132521' : '#14191F'}
            stroke={isHighlighted('alerts') ? '#54C2AA' : '#2E3742'}
            strokeWidth={isHighlighted('alerts') ? '1.6' : '1'}
          />
          <text
            x="326"
            y="124"
            fill={isHighlighted('alerts') ? '#54C2AA' : '#A7AFB9'}
            fontSize="9"
            fontFamily="var(--font-jetbrains-mono), monospace"
          >
            OBSERVABILITY
          </text>
          <text
            x="326"
            y="143"
            fill="#F4F2EC"
            fontSize="11.5"
            fontFamily="var(--font-inter-tight), sans-serif"
            fontWeight="600"
          >
            Alarms &amp; Logs
          </text>
          <text
            x="326"
            y="160"
            fill="#A7AFB9"
            fontSize="9.5"
            fontFamily="var(--font-jetbrains-mono), monospace"
          >
            Metrics · Routing
          </text>
          {isHighlighted('alerts') && (
            <circle cx="430" cy="118" r="4" fill={activePin.severityColor} />
          )}
        </svg>
      </div>

      {/* Active inspection detail strip */}
      <div className="border-t border-border-dark bg-dark-surface px-4 py-3.5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-[#54C2AA]">
            {activePin.tag}
          </span>
          <span
            className="inline-block h-2 w-2 rounded-full"
            style={{ backgroundColor: activePin.severityColor }}
          />
        </div>
        <p className="mt-1 text-sm font-medium text-ink-on-dark">
          {activePin.headline}
        </p>
        <p className="mt-0.5 text-xs text-ink-on-dark-muted">{activePin.detail}</p>
      </div>
    </div>
  );
}
