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
  priceInr?: string;
  priceUsd?: string;
  scope: string[];
  deliverables: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
  category: 'general' | 'access' | 'pricing' | 'scope';
}

export interface AuditArea {
  slug: 'cost' | 'backups' | 'monitoring' | 'reliability';
  title: string;
  shortTitle: string;
  summary: string;
  problemStatement: string;
  checks: string[];
  deliverables: string[];
  typicalFindings: {
    area: string;
    observation: string;
    impact: string;
  }[];
}

export const siteConfig = {
  brand: {
    name: 'InfraEnc',
    tagline: 'Read-only cloud infrastructure audits for software teams.',
    description:
      'InfraEnc reviews your AWS, Azure, or Google Cloud environment with read-only access and delivers a written, prioritised engineering report in 5 to 10 working days.',
    domain: process.env.NEXT_PUBLIC_SITE_URL || 'https://infraenc.example',
    contactEmail:
      process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'hello@infraenc.example',
    location: 'India · Serving startups in India, UK, and US',
    markets: ['India', 'United Kingdom', 'United States'],
  },

  /**
   * Honesty & Visibility Flags
   * Keep unverified proof sections hidden (`false`) until real evidence exists.
   */
  features: {
    showTestimonials: false,
    showClientLogos: false,
    showCaseStudies: false,
    showTeamPhotos: false,
    showPrices: false, // When false, displays defaultPriceLabel below
    enableAnalytics: false, // Also controls cookie notice applicability
    enableSampleReportEmailGate: true, // Offers optional email form for downloadable copy
  },

  defaultPriceLabel: 'Fixed price, quoted within 24 hours',

  social: {
    linkedin: '',
    github: '',
    x: '',
  },

  /**
   * Founders — replace placeholders before launch.
   * Photos stay hidden while `features.showTeamPhotos` is false or `photoUrl` is empty.
   */
  founders: [
    {
      name: 'Founder One (Replace before launch)',
      role: 'Co-founder · Client Scope & Quality Review',
      bio: 'Leads technical scoping, commercial agreements, and final engineering review of every delivered audit report.',
      photoUrl: '',
      linkedinUrl: '',
    },
    {
      name: 'Founder Two (Replace before launch)',
      role: 'Co-founder · Operations & Specialist Coordination',
      bio: 'Manages onboarding, read-only access governance, NDA execution, and delivery timelines with our vetted cloud specialists.',
      photoUrl: '',
      linkedinUrl: '',
    },
  ] as FounderProfile[],

  operatingModel: {
    summary:
      'The founders run scoping, client communication, and final report quality review. Hands-on technical review is performed by vetted independent cloud specialists working under mutual NDA.',
    accessModel: 'Read-only access only. Zero changes to your environment.',
    timeline: '5 to 10 working days after read-only access is verified.',
    accessRemovalWindow: 'Within 2 days of report delivery.',
    dataDeletionWindow: 'Within 30 days of report delivery.',
    satisfactionPolicy:
      'Includes one free revision of the report if anything in scope needs deeper clarity. If you remain unsatisfied after the revision, we refund 50% of the audit fee.',
    foundingClientProgram: {
      enabled: true,
      title: 'Founding Client Program',
      slots: 'First 3 to 5 clients',
      description:
        'Because InfraEnc is a new agency, our first 3 to 5 clients receive a discounted fixed-fee audit in exchange for an honest testimonial and a named or anonymised case study after delivery.',
    },
  },

  deliverables: [
    {
      title: 'Executive Summary',
      detail:
        'A plain-language brief for founders and engineering leads covering overall health, key risks, and top cost actions.',
    },
    {
      title: 'Detailed Findings',
      detail:
        'Resource-by-resource observations with exact configuration context, severity rating, and verification evidence.',
    },
    {
      title: 'Risk Matrix',
      detail:
        'Issues mapped by likelihood and operational impact so your team knows what can cause downtime versus what is minor hygiene.',
    },
    {
      title: 'Cost Savings Map',
      detail:
        'Concrete waste candidates (idle compute, unattached storage, unused IPs, commitment gaps) ordered by effort and recurring spend impact.',
    },
    {
      title: 'Prioritised Remediation Roadmap',
      detail:
        'A sequenced 30/60/90-day action checklist your existing developers can execute without guesswork.',
    },
    {
      title: 'One Review Meeting',
      detail:
        'A 45-to-60-minute walkthrough call with your technical lead to answer questions and clarify next steps.',
    },
  ],

  notIncluded: [
    'Security testing, vulnerability scanning, or penetration testing',
    'Compliance certification or readiness audits (SOC 2, ISO 27001, HIPAA, PCI-DSS)',
    'Application source-code review or refactoring',
    'Hands-on implementation or carrying out infrastructure changes in your account',
  ],

  auditAreas: [
    {
      slug: 'cost',
      title: 'Cloud Cost & Spend Hygiene',
      shortTitle: 'Cost',
      summary:
        'Find recurring cloud waste across compute, storage, networking, and purchasing commitments without disrupting running workloads.',
      problemStatement:
        'Growing startups rarely have time to revisit early infrastructure choices. Compute instances stay oversized after traffic patterns change, detached volumes quietly accumulate after deployments, and on-demand rates run indefinitely without commitments.',
      checks: [
        'Idle or consistently under-utilised compute instances, node groups, and managed databases',
        'Unattached block storage volumes, stale snapshots, and orphaned object-storage buckets',
        'Unused static / Elastic IP addresses, idle load balancers, and avoidable cross-zone data transfer',
        'Coverage gaps in Savings Plans, Reserved Instances, or Committed Use Discounts',
      ],
      deliverables: [
        'Itemised Cost Savings Map ranked by monthly recurring impact and implementation effort',
        'Right-sizing candidates backed by observed CPU, memory, and I/O utilisation windows',
        'Clean-up checklist distinguishing safe deletions from resources that need owner confirmation',
      ],
      typicalFindings: [
        {
          area: 'Compute sizing',
          observation:
            'Non-production environments and worker nodes running 24/7 on general-purpose instances with sustained low CPU utilisation.',
          impact: 'Recurring monthly compute spend above actual workload demand.',
        },
        {
          area: 'Orphaned storage & IPs',
          observation:
            'Unattached block volumes and unassociated Elastic IPs left behind after instance replacements or CI test runs.',
          impact: 'Silent fixed monthly charges that provide zero operational value.',
        },
        {
          area: 'Commitment gaps',
          observation:
            'Steady baseline production databases and core nodes billed purely at on-demand rates.',
          impact: 'Missed predictable discounts available without architectural changes.',
        },
      ],
    },
    {
      slug: 'backups',
      title: 'Backups & Recovery Readiness',
      shortTitle: 'Backups & recovery',
      summary:
        'Verify whether critical databases and stateful volumes actually have automated backups, sensible retention, and tested restore paths.',
      problemStatement:
        'Many teams assume cloud-managed databases are automatically protected. In practice, retention windows are too short, snapshots live only in the same region, or no one has ever verified that a backup actually restores cleanly under pressure.',
      checks: [
        'Automated backup schedules and point-in-time recovery configuration on primary databases',
        'Retention periods aligned with realistic incident-detection timelines',
        'Snapshot coverage on stateful block volumes and configuration stores',
        'Evidence of past restore drills and documented recovery steps (RPO / RTO clarity)',
      ],
      deliverables: [
        'Database and stateful-store backup coverage table',
        'Gap assessment highlighting unprotected or single-region snapshot dependencies',
        'Step-by-step restore verification checklist your team can run in staging',
      ],
      typicalFindings: [
        {
          area: 'Untested restores',
          observation:
            'Automated snapshots exist on paper, but no restore test has been executed or timed by the engineering team.',
          impact: 'Unknown actual recovery time and risk of silent backup misconfiguration during an outage.',
        },
        {
          area: 'Short retention or missing deletion protection',
          observation:
            'Default 1-to-7-day retention windows or missing termination/deletion protection on production databases.',
          impact: 'Insufficient recovery window for delayed data-corruption detection or accidental drops.',
        },
        {
          area: 'Single-region snapshot exposure',
          observation:
            'Backups stored solely in the primary region with no cross-region copy for critical data.',
          impact: 'Regional control-plane or account incidents remain single points of failure.',
        },
      ],
    },
    {
      slug: 'monitoring',
      title: 'Monitoring, Logging & Alerting',
      shortTitle: 'Monitoring & alerts',
      summary:
        'Audit whether your dashboards, log retention, and alert routing catch real failures early without burying engineers in noise.',
      problemStatement:
        'Early setups often suffer from one of two extremes: silent failures where customers notice outages before engineers do, or noisy alerts routed to a Slack channel everyone has muted.',
      checks: [
        'Core infrastructure and database metric coverage (CPU saturation, disk space, connection limits, error rates)',
        'Alert thresholds, routing targets, and escalation paths (who actually gets woken up)',
        'Application and infrastructure log collection, retention settings, and queryability',
        'Dead-letter queues, failed scheduled jobs, and certificate/quota expiry visibility',
      ],
      deliverables: [
        'Inventory of existing monitors, dashboards, and blind spots',
        'Actionable alert hygiene plan separating page-worthy incidents from informational warnings',
        'Recommended minimum baseline alerts tailored to your stack',
      ],
      typicalFindings: [
        {
          area: 'Disk and connection blind spots',
          observation:
            'Alerts configured for CPU spikes while database storage exhaustion and connection-pool saturation have no alarms.',
          impact: 'Preventable hard outages caused by full disks or exhausted connections.',
        },
        {
          area: 'Unowned alert channels',
          observation:
            'Critical alarms routed to unmonitored email aliases or high-noise chat channels without severity tiers.',
          impact: 'Slow incident detection and alert fatigue.',
        },
        {
          area: 'Uncapped log retention',
          observation:
            'Debug logs retained indefinitely in expensive hot storage or dropped immediately with no audit trail.',
          impact: 'Either rising observability bills or zero forensic trail when debugging incidents.',
        },
      ],
    },
    {
      slug: 'reliability',
      title: 'Reliability & Single Points of Failure',
      shortTitle: 'Reliability',
      summary:
        'Identify architectural single points of failure across compute, databases, networking, and availability zones before traffic spikes expose them.',
      problemStatement:
        'Infrastructure built quickly to ship an MVP often relies on a single database instance, single availability zone, or manual DNS/TLS steps. Those choices rarely fail in quiet weeks—they fail during launches or zone disruptions.',
      checks: [
        'Single points of failure across load balancers, compute tiers, queues, and NAT/egress paths',
        'Database high-availability configuration, read replicas, and failover readiness',
        'Multi-zone placement across availability zones for critical production services',
        'Autoscaling bounds, health-check configuration, and graceful shutdown behaviour',
      ],
      deliverables: [
        'Architecture risk map identifying single points of failure by service tier',
        'Database and multi-AZ resilience recommendations balanced against budget',
        'Sequenced hardening roadmap so critical uptime risks are fixed first',
      ],
      typicalFindings: [
        {
          area: 'Single-AZ database & compute',
          observation:
            'Production database and primary application nodes pinned to a single availability zone without standby failover.',
          impact: 'Complete application downtime during routine zone maintenance or hardware faults.',
        },
        {
          area: 'Broken or missing health checks',
          observation:
            'Load balancer health checks testing only TCP port openness rather than application dependency readiness.',
          impact: 'Traffic routed to unhealthy containers during deploys or partial failures.',
        },
        {
          area: 'Hardcoded scaling ceilings',
          observation:
            'Autoscaling groups or managed services capped at fixed counts or missing memory-based triggers.',
          impact: 'Service degradation during predictable traffic bursts.',
        },
      ],
    },
  ] as AuditArea[],

  packages: [
    {
      id: 'starter',
      name: 'Starter Audit',
      summary:
        'Focused review for early-stage teams running one primary production environment.',
      idealFor: 'Teams of 5–15 people on a single cloud account (AWS, Azure, or GCP).',
      timeline: '5 to 7 working days after access',
      priceInr: '',
      priceUsd: '',
      scope: [
        '1 cloud provider, 1 production environment (+ staging if shared)',
        'All 4 audit areas: Cost, Backups & recovery, Monitoring & alerts, Reliability',
        'Up to ~25 core cloud resources reviewed manually + automated baseline checks',
      ],
      deliverables: [
        'Executive Summary & Risk Matrix',
        'Detailed Findings & Cost Savings Map',
        'Prioritised 30/60/90-day Remediation Roadmap',
        'One 45-minute report review meeting',
      ],
    },
    {
      id: 'growth',
      name: 'Growth Audit',
      summary:
        'Comprehensive review for scaling SaaS teams with multiple environments, containers, or managed data stores.',
      idealFor: 'Teams of 15–50 people with multiple accounts, VPCs, or Kubernetes / ECS workloads.',
      timeline: '7 to 10 working days after access',
      priceInr: '',
      priceUsd: '',
      scope: [
        'Up to 2 cloud accounts / projects (e.g., production + staging)',
        'Deep-dive across Cost, Backups & recovery, Monitoring & alerts, Reliability',
        'Includes container / orchestration configuration and database replication review',
      ],
      deliverables: [
        'Everything in Starter Audit',
        'Environment-by-environment Cost Savings Map',
        'Backup restore verification checklist for staging',
        'One 60-minute review meeting + one async follow-up Q&A',
      ],
    },
    {
      id: 'advanced',
      name: 'Advanced Audit',
      summary:
        'Multi-account or multi-cloud infrastructure review for larger engineering teams preparing for scale.',
      idealFor: 'Teams of 50–100 people, multi-region setups, or combined AWS/GCP/Azure footprints.',
      timeline: '10 working days after access (scoped upfront)',
      priceInr: '',
      priceUsd: '',
      scope: [
        'Up to 4 cloud accounts / projects or 2 cloud providers',
        'Full 4-pillar infrastructure audit + cross-account networking & reliability review',
        'Tailored scoping workshop prior to access grant',
      ],
      deliverables: [
        'Everything in Growth Audit',
        'Multi-account Risk Matrix & architectural dependency notes',
        'Executive walkthrough + engineering team Q&A session',
        'One free scope-aligned revision included',
      ],
    },
  ] as AuditPackage[],

  faqs: [
    {
      category: 'access',
      question: 'Do you ever make changes to our cloud account?',
      answer:
        'No. We work strictly with read-only permissions (such as AWS ReadOnlyAccess / SecurityAudit-style view policies, Azure Reader, or GCP Viewer). We cannot modify resources, restart servers, or deploy code, and we do not carry out remediation changes ourselves.',
    },
    {
      category: 'general',
      question: 'Who actually performs the technical audit?',
      answer:
        'The founders lead scoping, client communication, and final quality review of every report. Hands-on infrastructure inspection is carried out by vetted independent cloud specialists working under strict NDA. We are transparent about this model rather than pretending to have a large full-time bench.',
    },
    {
      category: 'scope',
      question: 'Does this include penetration testing, SOC 2, or code review?',
      answer:
        'No. InfraEnc is strictly a cloud infrastructure audit agency focused on Cost, Backups & recovery, Monitoring & alerts, and Reliability. We do not offer cybersecurity penetration testing, compliance certifications (SOC 2 / ISO 27001), or application source-code reviews.',
    },
    {
      category: 'access',
      question: 'How do you handle our cloud data and access after the audit?',
      answer:
        'Before work begins, we sign a mutual NDA and written scope agreement. Read-only access is revoked or removed within 2 days of report delivery, and all exported metadata, notes, and working files are deleted within 30 days of delivery.',
    },
    {
      category: 'pricing',
      question: 'How is the audit priced and what if we are not satisfied?',
      answer:
        'Every engagement is fixed-price based on your cloud footprint and quoted within 24 hours of reviewing your request. Every report includes one free revision. If you remain unsatisfied after that revision, we refund 50% of the audit fee.',
    },
    {
      category: 'general',
      question: 'What is the Founding Client Program?',
      answer:
        'As a new agency, we offer our first 3 to 5 clients a discounted fixed-price audit in exchange for a candid testimonial and permission to publish an anonymised or named case study after delivery.',
    },
  ] as FaqItem[],

  navigation: {
    header: [
      { label: 'Services', href: '/services' },
      { label: 'How it works', href: '/how-it-works' },
      { label: 'Packages', href: '/packages' },
      { label: 'Sample report', href: '/sample-report' },
      { label: 'Insights', href: '/insights' },
      { label: 'About', href: '/about' },
    ],
    footerAudit: [
      { label: 'Services overview', href: '/services' },
      { label: 'Packages & scope', href: '/packages' },
      { label: 'How it works', href: '/how-it-works' },
      { label: 'Sample report', href: '/sample-report' },
      { label: 'Security & data handling', href: '/security' },
    ],
    footerCompany: [
      { label: 'About InfraEnc', href: '/about' },
      { label: 'Insights', href: '/insights' },
      { label: 'Request an audit', href: '/request-audit' },
      { label: 'Contact / Book a call', href: '/contact' },
    ],
    footerLegal: [
      { label: 'Privacy Policy', href: '/legal/privacy' },
      { label: 'Terms of Service', href: '/legal/terms' },
      { label: 'Cookie Notice', href: '/legal/cookies' },
    ],
  },
} as const;

