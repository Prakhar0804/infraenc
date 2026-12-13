/**
 * Central content & feature configuration for InfraEnc.
 * Edit this file to update copy, pricing visibility, team profiles, industries,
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
  eyebrow: string;
  title: string;
  shortTitle: string;
  bentoSummary: string;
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

export interface IndustryProfile {
  slug: 'saas' | 'fintech' | 'ecommerce';
  name: string;
  shortTitle: string;
  eyebrow: string;
  cardSummary: string;
  headline: string;
  intro: string;
  commonGaps: {
    area: string;
    detail: string;
  }[];
  auditFocus: string[];
}

export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  company: string;
  linkedinUrl?: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
}

export interface ClientLogoItem {
  name: string;
  href?: string;
}

export interface CaseStudyItem {
  slug: string;
  client: string;
  industry: string;
  title: string;
  summary: string;
  metrics: { label: string; value: string }[];
  details: string[];
}

export interface ExtraStatItem {
  value: string;
  label: string;
}

export const siteConfig = {
  brand: {
    name: 'InfraEnc',
    tagline: 'Read-only cloud infrastructure audits for software teams.',
    description:
      'InfraEnc reviews your AWS, Azure, or Google Cloud setup with read-only access and delivers a clear, prioritised report in 5 to 10 working days.',
    domain: process.env.NEXT_PUBLIC_SITE_URL || 'https://infraenc.vercel.app',
    contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || '',
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '',
    bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL || '',
    location: 'India · Serving startups in India, UK, and US',
    markets: ['India', 'United Kingdom', 'United States'],
  },

  announcementBar: {
    enabled: true,
    text: 'Founding-client audits open: first 3 to 5 clients get a reduced price.',
    ctaLabel: 'Learn more →',
    href: '/packages',
  },

  /**
   * Honesty & Visibility Flags
   * Keep unverified proof sections hidden (`false`) until real evidence exists.
   */
  features: {
    showClientLogos: false,
    showTestimonials: false,
    showCaseStudies: false,
    showCertifications: false,
    showStats: false,
    showTeamPhotos: false,
    showPrices: false,
    showPopularPackageLabel: false,
    enableAnalytics: false,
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
   * Proof sections populated later when real evidence exists.
   * Controlled strictly by `features.*` flags above.
   */
  clientLogos: [] as ClientLogoItem[],
  testimonials: [] as TestimonialItem[],
  certifications: [] as CertificationItem[],
  caseStudies: [] as CaseStudyItem[],
  extraStats: [] as ExtraStatItem[],

  /**
   * Founders — add real profiles here when ready.
   */
  founders: [] as FounderProfile[],

  operatingModel: {
    summary:
      'Independent cloud specialists do the technical work under NDA, supervised by the founders.',
    timeline: '5 to 10 working days',
    accessRemovalWindow: 'Within 2 days of report delivery.',
    dataDeletionWindow: 'Within 30 days of report delivery.',
    satisfactionPolicy:
      'One free report revision included; if still unsatisfied, 50% refund.',
    foundingClientProgram: {
      enabled: true,
      title: 'Founding Client Program',
      summary:
        'First 3 to 5 clients get a reduced price for honest feedback and a testimonial.',
      benefits: [
        'Discounted 4-pillar audit',
        'Founder scoping and review call',
        'Case study only with consent',
      ],
    },
  },

  commitments: [
    {
      id: 'read-only',
      title: 'Read-only access',
      detail: 'Zero write access.',
    },
    {
      id: 'nda',
      title: 'NDA before work',
      detail: 'Signed before start.',
    },
    {
      id: 'scope',
      title: 'Written scope',
      detail: 'Fixed price first.',
    },
    {
      id: 'revision',
      title: 'One free revision',
      detail: 'Or 50% refund.',
    },
  ],

  auditNumbers: [
    { value: '4', label: 'Areas reviewed' },
    { value: '5', label: 'Written deliverables' },
    { value: '5 to 10', label: 'Working days' },
    { value: '15 min', label: 'Free intro call' },
  ],

  reportDeliverables: [
    {
      code: 'D-01',
      title: 'Executive Summary',
      detail: 'Health score and top priorities for founders.',
    },
    {
      code: 'D-02',
      title: 'Detailed Findings',
      detail: 'Resource-level issues with severity and evidence.',
    },
    {
      code: 'D-03',
      title: 'Risk Matrix',
      detail: 'Outage likelihood ranked against business impact.',
    },
    {
      code: 'D-04',
      title: 'Cost Savings Map',
      detail: 'Safe monthly spend cuts ordered by effort.',
    },
    {
      code: 'D-05',
      title: 'Remediation Roadmap',
      detail: '30/60/90-day fix sequence plus a review call.',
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
      eyebrow: 'CUT THE WASTE',
      title: 'Cloud Cost & Spend Hygiene',
      shortTitle: 'Cost waste',
      bentoSummary:
        'Find idle compute, orphaned disks, unused static IPs, and missed savings plans.',
      homeProblem:
        'Idle servers, unattached disks, unused IPs, and missed savings plans.',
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
      eyebrow: 'RECOVER FAST',
      title: 'Backups & Recovery Readiness',
      shortTitle: 'Backups',
      bentoSummary:
        'Verify automated schedules, retention windows, and tested staging restore paths.',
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
      eyebrow: 'SEE PROBLEMS EARLY',
      title: 'Monitoring, Logging & Alerting',
      shortTitle: 'Monitoring',
      bentoSummary:
        'Catch full disks, exhausted pools, and failing jobs before customers report them.',
      homeProblem:
        'No disk or connection alarms, muted channels, or unbounded log bills.',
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
      eyebrow: 'STAY ONLINE',
      title: 'Reliability & Single Points of Failure',
      shortTitle: 'Reliability',
      bentoSummary:
        'Spot single-AZ databases, shallow health checks, and brittle scaling limits.',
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

  industries: [
    {
      slug: 'saas',
      name: 'SaaS Startups',
      shortTitle: 'SaaS',
      eyebrow: 'SOFTWARE',
      cardSummary:
        'Always-on staging clusters, single-AZ databases, and missing disk alarms.',
      headline: 'Cloud infrastructure audits for SaaS startups',
      intro:
        'Product engineers ship fast, leaving behind non-production environments running 24/7, single-AZ databases, and muted alert channels.',
      commonGaps: [
        {
          area: 'Always-on staging & preview environments',
          detail: 'QA and dev clusters left on production-grade sizing overnight and on weekends.',
        },
        {
          area: 'Database disk & connection blind spots',
          detail: 'CPU alarms configured while storage exhaustion and connection saturation have none.',
        },
        {
          area: 'Untested tenant database restores',
          detail: 'Daily automated snapshots enabled without ever verifying restore duration.',
        },
      ],
      auditFocus: [
        'Non-prod compute scheduling and Savings Plan baseline review',
        'Multi-AZ failover readiness on primary RDS / Cloud SQL instances',
        'Dead-letter queue, 5xx rate, and storage saturation alerts',
      ],
    },
    {
      slug: 'fintech',
      name: 'Fintech Startups',
      shortTitle: 'Fintech',
      eyebrow: 'FINTECH',
      cardSummary:
        'Short snapshot retention, single-region backups, and silent worker queues.',
      headline: 'Cloud infrastructure audits for fintech teams',
      intro:
        'Financial and ledger workloads cannot tolerate silent queue failures, short snapshot retention, or unverified recovery runbooks.',
      commonGaps: [
        {
          area: 'Short retention & missing deletion locks',
          detail: 'Default 7-day database retention without cross-region copies or deletion protection.',
        },
        {
          area: 'Silent background job failures',
          detail: 'Webhook and settlement queues accumulating dead-letter messages with no alarm.',
        },
        {
          area: 'Unbounded audit & debug log retention',
          detail: 'Verbose logs retained indefinitely in hot storage without lifecycle policies.',
        },
      ],
      auditFocus: [
        'Point-in-time recovery, retention length, and staging restore drill checklist',
        'Queue depth, worker latency, and database lock alerting',
        'Multi-zone resilience across API, NAT gateways, and databases',
      ],
    },
    {
      slug: 'ecommerce',
      name: 'E-commerce Brands',
      shortTitle: 'E-commerce',
      eyebrow: 'E-COMMERCE',
      cardSummary:
        'Tight scaling caps before sales spikes, stale volumes, and shallow health checks.',
      headline: 'Cloud infrastructure audits for e-commerce teams',
      intro:
        'Campaign drops and seasonal sales quickly expose hard autoscaling ceilings, cache bottlenecks, and slow load-balancer failover.',
      commonGaps: [
        {
          area: 'Tight scaling ceilings during launches',
          detail: 'Worker or container autoscaling capped low or missing memory-based triggers.',
        },
        {
          area: 'Shallow load balancer health checks',
          detail: 'Health checks passing on static port checks while database connections stall.',
        },
        {
          area: 'Accumulated media & snapshot clutter',
          detail: 'Unattached block volumes and uncleaned object buckets raising storage bills.',
        },
      ],
      auditFocus: [
        'Autoscaling limits, readiness probes, and graceful shutdown review',
        'CDN, load balancer, and database read-replica readiness checks',
        'Orphaned storage cleanup and steady-state compute commitments',
      ],
    },
  ] as IndustryProfile[],

  sampleFindingsCards: [
    {
      id: 'EX-01',
      pillar: 'Cost waste',
      title: 'Non-prod & orphaned EBS',
      summary: 'Fictional AWS SaaS account.',
      metrics: [
        { label: 'Idle', value: '2 clusters' },
        { label: 'Unused', value: '1.8 TB' },
        { label: 'Waste', value: '$1,103/mo' },
      ],
    },
    {
      id: 'EX-02',
      pillar: 'Backups',
      title: 'Untested 7-day snapshots',
      summary: 'Fictional primary PostgreSQL.',
      metrics: [
        { label: 'Retention', value: '7 days' },
        { label: 'Drills', value: '0 logged' },
        { label: 'Severity', value: 'HIGH' },
      ],
    },
    {
      id: 'EX-03',
      pillar: 'Reliability',
      title: 'Single-AZ & no disk alert',
      summary: 'Fictional production API.',
      metrics: [
        { label: 'Standby', value: 'Disabled' },
        { label: 'Disk alarm', value: 'Missing' },
        { label: 'Effort', value: '< 2 hours' },
      ],
    },
  ],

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
        'No. Read-only access only, zero changes.',
    },
    {
      question: 'Who reviews our infrastructure?',
      answer:
        'Vetted specialists under NDA; founders review everything.',
    },
    {
      question: 'Do you cover pen-testing or SOC 2?',
      answer:
        'No. Cost, backups, alerts, and reliability only.',
    },
    {
      question: 'When do you remove access and data?',
      answer:
        'Access removed in 2 days; notes deleted in 30.',
    },
    {
      question: 'How do pricing and revisions work?',
      answer:
        'Fixed quote in 24h; one free revision or 50% refund.',
    },
    {
      question: 'What happens after the audit?',
      answer:
        'Use the roadmap, or after an audit, we can help fix what we found.',
    },
  ] as FaqItem[],

  navigation: {
    header: [
      { label: 'How it works', href: '/how-it-works' },
      { label: 'Packages', href: '/packages' },
      { label: 'Sample report', href: '/sample-report' },
      { label: 'Insights', href: '/insights' },
      { label: 'About', href: '/about' },
    ],
    footerServices: [
      { label: 'Cost waste', href: '/services/cost' },
      { label: 'Backups & recovery', href: '/services/backups' },
      { label: 'Monitoring & alerts', href: '/services/monitoring' },
      { label: 'Reliability', href: '/services/reliability' },
    ],
    footerIndustries: [
      { label: 'SaaS startups', href: '/industries/saas' },
      { label: 'Fintech startups', href: '/industries/fintech' },
      { label: 'E-commerce brands', href: '/industries/ecommerce' },
    ],
    footerInsights: [
      { label: 'All insights', href: '/insights' },
      { label: 'Sample report', href: '/sample-report' },
      { label: 'RSS feed', href: '/insights/rss.xml' },
    ],
    footerCompany: [
      { label: 'About InfraEnc', href: '/about' },
      { label: 'How it works', href: '/how-it-works' },
      { label: 'Packages', href: '/packages' },
      { label: 'Security & access', href: '/security' },
      { label: 'Book a free 15-minute call', href: '/contact' },
    ],
    footerLegal: [
      { label: 'Privacy Policy', href: '/legal/privacy' },
      { label: 'Terms of Service', href: '/legal/terms' },
      { label: 'Cookie Notice', href: '/legal/cookies' },
    ],
  },
} as const;
