/**
 * Illustrative Sample Audit Report Data
 * Clearly labelled as fictional data for demonstration purposes only.
 */

export type SeverityLevel = 'HIGH' | 'MEDIUM' | 'LOW';

export interface SampleFinding {
  id: string;
  pillar: 'Cost' | 'Backups' | 'Monitoring' | 'Reliability';
  severity: SeverityLevel;
  title: string;
  resource: string;
  observation: string;
  recommendation: string;
  effort: 'Low (< 2h)' | 'Medium (0.5–1d)' | 'High (1–3d)';
}

export interface SampleSavingsItem {
  id: string;
  item: string;
  category: string;
  currentMonthlyUsd: string;
  estimatedSavingsUsd: string;
  riskOfChange: 'Low' | 'Medium';
  action: string;
}

export interface SampleRoadmapStep {
  phase: 'Days 1–7 (Immediate)' | 'Days 8–30 (Short-term)' | 'Days 31–60 (Structural)';
  findingIds: string[];
  action: string;
  ownerRole: string;
}

export const sampleReport = {
  bannerLabel: 'Illustrative sample, fictional data',
  meta: {
    reportId: 'INFRAENC-SAMPLE-2026-01',
    fictionalClient: 'Northbeam Ledger Pvt. Ltd. (Fictional SaaS company)',
    environment: 'AWS (ap-south-1 Mumbai) · ~38 engineers · Fictional account',
    auditWindow: '7 working days (Illustrative)',
    scopePillars: ['Cost', 'Backups & recovery', 'Monitoring & alerts', 'Reliability'],
  },
  executiveSummary: [
    'This illustrative report demonstrates the structure, depth, and tone of an InfraEnc cloud infrastructure audit. All company names, resource IDs, and dollar figures below are fictional.',
    'In this fictional SaaS setup, the production API and PostgreSQL database operate cleanly under normal traffic, but two reliability risks require near-term attention: the primary database runs in a single Availability Zone without tested restore procedures, and database disk exhaustion has no configured alarm.',
    'On the cost side, straightforward hygiene changes (removing unattached EBS volumes, releasing unused Elastic IPs, scheduling non-production worker nodes, and covering baseline compute with a 1-year Compute Savings Plan) account for the majority of recoverable monthly spend without architectural rewrites.',
  ],
  riskMatrix: [
    {
      likelihood: 'High',
      impact: 'High',
      count: 2,
      summary: 'Single-AZ primary RDS instance; missing disk-space & connection-pool alerts.',
      severity: 'HIGH' as SeverityLevel,
    },
    {
      likelihood: 'Medium',
      impact: 'High',
      count: 1,
      summary: 'Backup snapshots retained for 7 days only; zero recorded restore tests.',
      severity: 'HIGH' as SeverityLevel,
    },
    {
      likelihood: 'High',
      impact: 'Medium',
      count: 2,
      summary: '24/7 oversized staging compute and orphaned EBS/EIP resources.',
      severity: 'MEDIUM' as SeverityLevel,
    },
    {
      likelihood: 'Low',
      impact: 'Low',
      count: 2,
      summary: 'Unbounded CloudWatch log retention on debug groups; no owner tags on 14 resources.',
      severity: 'LOW' as SeverityLevel,
    },
  ],
  findings: [
    {
      id: 'REL-01',
      pillar: 'Reliability',
      severity: 'HIGH',
      title: 'Primary production database deployed in Single-AZ configuration',
      resource: 'rds:prod-core-pg15 (ap-south-1a)',
      observation:
        'Multi-AZ standby is disabled on the primary PostgreSQL instance. Planned maintenance or an Availability Zone disruption triggers hard API downtime.',
      recommendation:
        'Enable Multi-AZ standby during the next scheduled maintenance window and verify application connection retry behaviour.',
      effort: 'Low (< 2h)',
    },
    {
      id: 'MON-01',
      pillar: 'Monitoring',
      severity: 'HIGH',
      title: 'No alerts on database free storage space or active connection saturation',
      resource: 'cloudwatch:rds-prod-core-pg15',
      observation:
        'Alarms exist for CPU > 85%, but FreeStorageSpace and DatabaseConnections have no thresholds or notification targets.',
      recommendation:
        'Add warning (20% free) and critical (10% free) storage alarms plus a connection-count alarm at 80% of max_connections.',
      effort: 'Low (< 2h)',
    },
    {
      id: 'BKP-01',
      pillar: 'Backups',
      severity: 'HIGH',
      title: '7-day snapshot retention with no documented or tested restore drill',
      resource: 'rds:prod-core-pg15 · ebs-snapshots',
      observation:
        'Automated snapshots expire after 7 days and no team member has executed a staging restore test to measure actual RTO.',
      recommendation:
        'Extend automated backup retention to 30 days, enable deletion protection, and run a timed staging restore drill.',
      effort: 'Medium (0.5–1d)',
    },
    {
      id: 'COST-01',
      pillar: 'Cost',
      severity: 'MEDIUM',
      title: 'Staging EKS node group and RDS instance running 24/7 on production sizing',
      resource: 'eks:staging-workers · rds:staging-pg15',
      observation:
        'Staging workloads show < 4% average CPU between 21:00 and 08:00 IST and throughout weekends, yet run continuously.',
      recommendation:
        'Downsize staging RDS instance class and add an automated weekday stop/start schedule outside engineering hours.',
      effort: 'Medium (0.5–1d)',
    },
    {
      id: 'COST-02',
      pillar: 'Cost',
      severity: 'MEDIUM',
      title: '11 unattached EBS gp2 volumes and 6 unassociated Elastic IPs',
      resource: 'ec2:vol-* (1.8 TB total) · vpc:eipalloc-*',
      observation:
        'Volumes and static IPs from retired worker nodes remain allocated for 60–190 days with zero attachment activity.',
      recommendation:
        'Take final snapshots of volumes older than 30 days, confirm with infrastructure owner, and delete orphaned volumes/IPs.',
      effort: 'Low (< 2h)',
    },
    {
      id: 'REL-02',
      pillar: 'Reliability',
      severity: 'MEDIUM',
      title: 'Application Load Balancer health check validates TCP port only',
      resource: 'elbv2:prod-api-alb',
      observation:
        'Target group health check hits `/` returning static 200 without verifying database connectivity or worker queue health.',
      recommendation:
        'Point health check to a lightweight `/healthz/ready` endpoint with bounded database ping timeout.',
      effort: 'Low (< 2h)',
    },
    {
      id: 'MON-02',
      pillar: 'Monitoring',
      severity: 'LOW',
      title: 'Debug application log groups set to Never Expire retention',
      resource: 'logs:/ecs/prod-api-debug',
      observation:
        'High-volume verbose request logs accumulate indefinitely in standard hot log storage.',
      recommendation:
        'Set log retention to 30 days on debug groups and 90 days on audit/error groups.',
      effort: 'Low (< 2h)',
    },
  ] as SampleFinding[],
  costSavingsMap: [
    {
      id: 'SAV-01',
      item: '1-Year No-Upfront Compute Savings Plan for baseline production ECS/EKS nodes',
      category: 'Commitments',
      currentMonthlyUsd: '$1,840',
      estimatedSavingsUsd: '$460 / mo',
      riskOfChange: 'Low',
      action: 'Purchase conservative 70% baseline coverage after reviewing 60-day usage floor.',
    },
    {
      id: 'SAV-02',
      item: 'Weekday schedule & right-size for staging compute and staging RDS',
      category: 'Non-prod scheduling',
      currentMonthlyUsd: '$690',
      estimatedSavingsUsd: '$380 / mo',
      riskOfChange: 'Low',
      action: 'Downsize staging RDS and pause worker nodes 21:00–08:00 IST + weekends.',
    },
    {
      id: 'SAV-03',
      item: 'Remove 11 unattached EBS volumes (1.8 TB) + migrate remaining gp2 to gp3',
      category: 'Storage hygiene',
      currentMonthlyUsd: '$310',
      estimatedSavingsUsd: '$215 / mo',
      riskOfChange: 'Low',
      action: 'Snapshot & delete unattached volumes; convert active gp2 volumes to gp3 online.',
    },
    {
      id: 'SAV-04',
      item: 'Release 6 unassociated Elastic IPs and 1 idle staging ALB',
      category: 'Networking',
      currentMonthlyUsd: '$48',
      estimatedSavingsUsd: '$48 / mo',
      riskOfChange: 'Low',
      action: 'Confirm DNS records are unused, then release IPs and remove idle ALB.',
    },
  ] as SampleSavingsItem[],
  roadmap: [
    {
      phase: 'Days 1–7 (Immediate)',
      findingIds: ['MON-01', 'COST-02', 'MON-02'],
      action:
        'Add RDS free-storage and connection alarms; snapshot and clean up orphaned EBS volumes/EIPs; cap debug log retention.',
      ownerRole: 'Backend / Platform Engineer',
    },
    {
      phase: 'Days 8–30 (Short-term)',
      findingIds: ['REL-01', 'BKP-01', 'REL-02'],
      action:
        'Enable RDS Multi-AZ standby, extend backup retention to 30 days, run first timed staging restore drill, and tighten ALB readiness checks.',
      ownerRole: 'Engineering Lead + Backend',
    },
    {
      phase: 'Days 31–60 (Structural)',
      findingIds: ['COST-01', 'SAV-01'],
      action:
        'Automate off-hours staging shutdown and apply conservative 1-year Compute Savings Plan once baseline is verified.',
      ownerRole: 'Engineering Lead + Finance',
    },
  ] as SampleRoadmapStep[],
};

