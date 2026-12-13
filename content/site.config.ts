/**
 * Central content & feature configuration for InfraEnc.
 * Edit this file to update copy, pricing visibility, team profiles, packages,
 * and proof sections. Never hard-code secrets here; use environment variables.
 */

export interface FounderProfile {
  name: string;
  role: string;
  bio: string;
  photoUrl?: string;
  linkedinUrl?: string;
}

export interface AuditPackage {
  id: 'starter' | 'growth' | 'advanced';
  name: string;
  summary: string;
  idealFor: string;
  timeline: string;
  priceFromInr?: string;
  priceFromUsd?: string;
  scope: string[];
  deliverables: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface AuditArea {
  slug: 'cost' | 'backups' | 'monitoring' | 'reliability';
  title: string;
  shortTitle: string;
  homeProblem: string;
  summary: string;
  problemStatement: string;
  checks: string[];
  deliverables: string[];
  typicalFindings: {
    area: string;
    observation: string;
    impact: string;
  }[];
  cliSnippet: {
    label: string;
    code: string;
  };
}

export const siteConfig = {
  brand: {
    name: 'InfraEnc',
    tagline: 'Read-only cloud infrastructure audits for software teams.',
    description:
      'InfraEnc reviews your AWS, Azure, or Google Cloud setup with read-only access and delivers a clear, prioritised report in 5 to 10 working days.',
    domain: process.env.NEXT_PUBLIC_SITE_URL || 'https://infraenc.vercel.app',
    contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || '',
    location: 'India · Serving startups in India, UK, and US',
    markets: ['India', 'United Kingdom', 'United States'],
  },

  /**
   * Honesty & Visibility Flags
   * Keep unverified proof sections hidden (`false`) until real evidence exists.
   */
  features: {
    showTestimonials: false,
    showCertifications: false,
    showCaseStudies: false,
    showClientLogos: false,
    showTeamPhotos: false,
    showPrices: false, // When true, shows `From ...` prices per package
    showPopularPackageLabel: false, // Enable only once real selection data exists
    enableAnalytics: false, // Also controls cookie notice applicability
    enableSampleReportEmailGate: true,
  },

  defaultPriceLabel: 'Fixed price, quoted within 24 hours',
  pricingFooterNote:
    'Fixed price. Written scope before we start. One free report revision.',
  postAuditNote: 'After an audit, we can help fix what we found.',

  social: {
    linkedin: '',
    github: '',
    x: '',
  },

  /**
   * Founders — add real profiles here when ready.
   * Any entry missing name/role/bio is hidden automatically (never shows placeholders).
   */
  founders: [] as FounderProfile[],

  operatingModel: {
    summary:
      'The founders handle scoping and final quality review. Technical checks are run by vetted independent cloud specialists under NDA.',
    timeline: '5 to 10 working days after read-only access is verified.',
    accessRemovalWindow: 'Within 2 days of report delivery.',
    dataDeletionWindow: 'Within 30 days of report delivery.',
    satisfactionPolicy:
      'One free report revision included; if still unsatisfied, we refund 50% of the audit fee.',
    foundingClientProgram: {
      enabled: true,
      title: 'Founding Client Program',
      description:
        "We're taking on our first 3 to 5 clients at a reduced price. In return we ask for honest feedback and, if you're happy, a testimonial.",
    },
  },

  reportDeliverables: [
    {
      code: 'D-01',
      title: 'Executive Summary',
      detail: 'Health score and top actions for founders.',
    },
    {
      code: 'D-02',
      title: 'Detailed Findings',
      detail: 'Resource issues with severity and evidence.',
    },
    {
      code: 'D-03',
      title: 'Risk Matrix',
      detail: 'Likelihood ranked against business impact.',
    },
    {
      code: 'D-04',
      title: 'Cost Savings Map',
      detail: 'Safe spend cuts ordered by effort.',
    },
    {
      code: 'D-05',
      title: 'Remediation Roadmap',
      detail: '30/60/90-day plan plus one review call.',
    },
  ],

  notIncluded: [
    'Security testing, vulnerability scanning, or penetration testing',
    'Compliance certifications (SOC 2, ISO 27001, HIPAA, PCI-DSS)',
    'Application source-code review',
    'Ongoing DevOps retainers or managed operations',
  ],

  auditAreas: [
    {
      slug: 'cost',
      title: 'Cloud Cost & Spend Hygiene',
      shortTitle: 'Cost waste',
      homeProblem:
        'Idle instances, unattached disks, unused IPs, and missed savings plans.',
      summary:
        'Spot recurring waste across compute, storage, networking, and commitments.',
      problemStatement:
        'Oversized staging servers, orphaned volumes, and unattached static IPs quietly inflate cloud bills month after month.',
      checks: [
        'Idle or under-utilised compute instances and managed databases',
        'Unattached block volumes, stale snapshots, and orphaned buckets',
        'Unused static / Elastic IPs and idle load balancers',
        'Coverage gaps in Savings Plans, Reserved Instances, or CUDs',
      ],
      deliverables: [
        'Itemised Cost Savings Map ranked by monthly impact and effort',
        'Right-sizing list backed by CPU, memory, and I/O windows',
        'Safe deletion checklist requiring explicit owner sign-off',
      ],
      typicalFindings: [
        {
          area: 'Non-prod 24/7 compute',
          observation: 'Staging servers and RDS running nights and weekends at < 5% CPU.',
          impact: 'Unnecessary fixed monthly compute spend.',
        },
        {
          area: 'Orphaned EBS & IPs',
          observation: 'Detached block volumes and static IPv4s left after deploys.',
          impact: 'Silent monthly charges with zero operational value.',
        },
        {
          area: 'On-demand baselines',
          observation: 'Steady production nodes billed on-demand without 1-year commitments.',
          impact: 'Missed predictable discounts without changing architecture.',
        },
      ],
      cliSnippet: {
        label: 'Read-only cost waste check (AWS CLI example)',
        code: 'aws ec2 describe-volumes --filters Name=status,Values=available --query "Volumes[*].[VolumeId,Size,VolumeType]"',
      },
    },
    {
      slug: 'backups',
      title: 'Backups & Recovery Readiness',
      shortTitle: 'Untested backups',
      homeProblem:
        'Snapshots enabled on paper, but retention is short or restores were never tested.',
      summary:
        'Verify automated backups, retention windows, and real restore paths.',
      problemStatement:
        'Default 7-day retention, single-region snapshots, or untested restores leave teams exposed during data loss.',
      checks: [
        'Automated backups and point-in-time recovery on primary databases',
        'Retention windows compared against realistic incident detection times',
        'Snapshot coverage on stateful volumes and parameter stores',
        'Deletion protection and documented staging restore steps',
      ],
      deliverables: [
        'Database and stateful-volume backup coverage matrix',
        'Single-region and retention gap findings',
        'Step-by-step staging restore drill checklist',
      ],
      typicalFindings: [
        {
          area: 'Untested restores',
          observation: 'Daily snapshots enabled, but no restore test ever timed.',
          impact: 'Unknown RTO and hidden KMS/parameter misconfigurations.',
        },
        {
          area: 'Short retention',
          observation: 'Default 1–7 day retention without deletion protection.',
          impact: 'No clean snapshot if corruption is noticed late.',
        },
        {
          area: 'Single-region lock-in',
          observation: 'Snapshots stored solely in the primary region.',
          impact: 'Regional or account issues wipe primary and backup together.',
        },
      ],
      cliSnippet: {
        label: 'Read-only backup policy check (AWS CLI example)',
        code: 'aws rds describe-db-instances --query "DBInstances[*].[DBInstanceIdentifier,BackupRetentionPeriod,DeletionProtection]"',
      },
    },
    {
      slug: 'monitoring',
      title: 'Monitoring, Logging & Alerting',
      shortTitle: 'Missing alerts',
      homeProblem:
        'No disk or connection alarms, muted alert channels, or unbounded log bills.',
      summary:
        'Ensure alerts catch real failures early without noisy false positives.',
      problemStatement:
        'Teams either miss outages until customers complain or ignore Slack channels flooded with low-signal warnings.',
      checks: [
        'Core saturation metrics: CPU, free disk, DB connections, 5xx rates',
        'Alert routing, thresholds, and escalation ownership',
        'Log collection, retention caps, and cost controls',
        'Dead-letter queues, failed cron jobs, and TLS/quota alarms',
      ],
      deliverables: [
        'Inventory of active monitors and critical blind spots',
        'Alert routing cleanup separating pages from warnings',
        'Minimum baseline alarm spec for your stack',
      ],
      typicalFindings: [
        {
          area: 'Disk & pool blind spots',
          observation: 'CPU alarms exist while DB free storage and connections have none.',
          impact: 'Sudden hard outages from full disks or exhausted pools.',
        },
        {
          area: 'Muted alert targets',
          observation: 'Critical errors routed to unmonitored emails or noisy channels.',
          impact: 'Delayed detection during real incidents.',
        },
        {
          area: 'Never-expire logs',
          observation: 'Verbose debug logs kept indefinitely in hot storage.',
          impact: 'Steadily growing observability bills.',
        },
      ],
      cliSnippet: {
        label: 'Read-only alarm coverage check (AWS CLI example)',
        code: 'aws cloudwatch describe-alarms --query "MetricAlarms[*].[AlarmName,MetricName,Threshold]"',
      },
    },
    {
      slug: 'reliability',
      title: 'Reliability & Single Points of Failure',
      shortTitle: 'Single points of failure',
      homeProblem:
        'Single-zone databases, broken health checks, and tight scaling limits.',
      summary:
        'Find architectural bottlenecks across compute, databases, and availability zones.',
      problemStatement:
        'MVP infrastructure often hides single points of failure—single-AZ databases or shallow TCP checks—that break under traffic spikes.',
      checks: [
        'Single points of failure across LBs, compute, queues, and NAT',
        'Database high availability, read replicas, and failover setup',
        'Multi-zone placement for critical production workloads',
        'Autoscaling bounds, readiness probes, and graceful shutdowns',
      ],
      deliverables: [
        'Service-by-service SPOF risk matrix',
        'Budget-aware multi-AZ and database resilience fixes',
        'Prioritised hardening sequence before your next launch spike',
      ],
      typicalFindings: [
        {
          area: 'Single-AZ database',
          observation: 'Primary production DB running in one zone with no standby.',
          impact: 'Hard downtime during zone faults or maintenance.',
        },
        {
          area: 'Shallow health checks',
          observation: 'Load balancer checks port 80 without verifying DB readiness.',
          impact: 'Traffic hits broken containers during deploys.',
        },
        {
          area: 'Fixed scaling ceilings',
          observation: 'Worker groups capped at static counts without memory triggers.',
          impact: 'Timeouts and dropped jobs during traffic bursts.',
        },
      ],
      cliSnippet: {
        label: 'Read-only Multi-AZ check (AWS CLI example)',
        code: 'aws rds describe-db-instances --query "DBInstances[*].[DBInstanceIdentifier,MultiAZ,AvailabilityZone]"',
      },
    },
  ] as AuditArea[],

  packages: [
    {
      id: 'starter',
      name: 'Starter Audit',
      summary: 'Single production environment for early-stage teams.',
      idealFor: '5–15 people · 1 cloud account',
      timeline: '5–7 working days',
      priceFromInr: '',
      priceFromUsd: '',
      scope: [
        '1 cloud provider, 1 production environment',
        'All 4 pillars: Cost, Backups, Monitoring, Reliability',
        'Up to ~25 core cloud resources reviewed',
      ],
      deliverables: [
        '5-part written report & Cost Savings Map',
        '45-minute review meeting',
      ],
    },
    {
      id: 'growth',
      name: 'Growth Audit',
      summary: 'Scaling SaaS stacks with staging, containers, or managed DBs.',
      idealFor: '15–50 people · up to 2 accounts',
      timeline: '7–10 working days',
      priceFromInr: '',
      priceFromUsd: '',
      scope: [
        'Up to 2 accounts (e.g., production + staging)',
        'Deep-dive across all 4 pillars + container/DB setup',
        'Staging restore verification checklist',
      ],
      deliverables: [
        'Everything in Starter + per-environment Savings Map',
        '60-minute review call + async follow-up Q&A',
      ],
    },
    {
      id: 'advanced',
      name: 'Advanced Audit',
      summary: 'Multi-account, multi-region, or multi-cloud footprints.',
      idealFor: '50–100 people · up to 4 accounts',
      timeline: '10 working days',
      priceFromInr: '',
      priceFromUsd: '',
      scope: [
        'Up to 4 accounts or 2 cloud providers',
        'Full 4-pillar audit + cross-account reliability review',
        'Upfront scoping workshop',
      ],
      deliverables: [
        'Multi-account Risk Matrix & dependency notes',
        'Executive + engineering team walkthrough',
      ],
    },
  ] as AuditPackage[],

  faqs: [
    {
      question: 'Do you change anything in our cloud account?',
      answer:
        'No. We use strictly read-only permissions and make zero changes.',
    },
    {
      question: 'Who reviews our infrastructure?',
      answer:
        'Vetted specialists under NDA inspect your setup; founders review every report.',
    },
    {
      question: 'Do you cover pen-testing or SOC 2?',
      answer:
        'No. We audit cost, backups, alerts, and reliability only.',
    },
    {
      question: 'When do you remove access and data?',
      answer:
        'Access is removed within 2 days of delivery; notes are deleted within 30.',
    },
    {
      question: 'How do pricing and revisions work?',
      answer:
        'Fixed price quoted in 24 hours, with one free revision or a 50% refund.',
    },
    {
      question: 'What happens after the audit?',
      answer:
        'Execute the roadmap yourself, or after an audit we can help fix what we found.',
    },
  ] as FaqItem[],

  navigation: {
    header: [
      { label: 'Services', href: '/services' },
      { label: 'Packages', href: '/packages' },
      { label: 'Sample report', href: '/sample-report' },
      { label: 'How it works', href: '/how-it-works' },
      { label: 'Insights', href: '/insights' },
      { label: 'About', href: '/about' },
    ],
    footerAudit: [
      { label: 'Services', href: '/services' },
      { label: 'Packages', href: '/packages' },
      { label: 'Sample report', href: '/sample-report' },
      { label: 'How it works', href: '/how-it-works' },
      { label: 'Security & data handling', href: '/security' },
    ],
    footerCompany: [
      { label: 'About', href: '/about' },
      { label: 'Insights', href: '/insights' },
      { label: 'Request an audit', href: '/request-audit' },
      { label: 'Book a free 15-minute call', href: '/contact' },
    ],
    footerLegal: [
      { label: 'Privacy Policy', href: '/legal/privacy' },
      { label: 'Terms of Service', href: '/legal/terms' },
      { label: 'Cookie Notice', href: '/legal/cookies' },
    ],
  },
} as const;
