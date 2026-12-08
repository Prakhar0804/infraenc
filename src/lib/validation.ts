import { z } from 'zod';

export const CLOUD_PROVIDERS = ['AWS', 'Azure', 'Google Cloud', 'Other / Hybrid'] as const;

export const MONTHLY_SPEND_RANGES = [
  'Under $1,000 / mo (or under ₹80k)',
  '$1,000 – $5,000 / mo (₹80k – ₹4L)',
  '$5,000 – $20,000 / mo (₹4L – ₹16L)',
  '$20,000+ / mo (₹16L+)',
  'Not sure yet',
] as const;

export const TEAM_SIZE_RANGES = [
  '1 – 5 people',
  '5 – 20 people',
  '20 – 50 people',
  '50 – 100 people',
  '100+ people',
] as const;

export const AUDIT_INTEREST_AREAS = [
  { id: 'cost', label: 'Cost & spend hygiene' },
  { id: 'backups', label: 'Backups & recovery' },
  { id: 'monitoring', label: 'Monitoring & alerts' },
  { id: 'reliability', label: 'Reliability & single points of failure' },
] as const;

export const LEAD_STATUSES = [
  'NEW',
  'CONTACTED',
  'CALL_BOOKED',
  'PROPOSAL_SENT',
  'WON',
  'LOST',
] as const;

export const LEAD_STATUS_LABELS: Record<(typeof LEAD_STATUSES)[number], string> = {
  NEW: 'New',
  CONTACTED: 'Contacted',
  CALL_BOOKED: 'Call booked',
  PROPOSAL_SENT: 'Proposal sent',
  WON: 'Won',
  LOST: 'Lost',
};

export const auditRequestSchema = z.object({
  company: z.string().trim().min(2, 'Company name is required').max(120),
  website: z
    .string()
    .trim()
    .min(3, 'Company website or product URL is required')
    .max(200),
  cloudProviders: z
    .array(z.string().min(1))
    .min(1, 'Select at least one cloud provider'),
  monthlySpendRange: z.string().min(1, 'Select an approximate monthly cloud bill'),
  teamSize: z.string().min(1, 'Select your team size'),
  areasOfInterest: z
    .array(z.string().min(1))
    .min(1, 'Select at least one audit area'),
  contactName: z.string().trim().min(2, 'Your name is required').max(100),
  contactEmail: z.string().trim().email('Enter a valid work email'),
  accessContact: z
    .string()
    .trim()
    .min(2, 'Specify who will grant read-only access')
    .max(150),
  preferredCallTime: z
    .string()
    .trim()
    .min(2, 'Let us know your preferred time window and timezone')
    .max(150),
  notes: z.string().trim().max(2000).optional().default(''),
  consent: z.literal(true, {
    errorMap: () => ({
      message: 'Please confirm you accept our privacy policy and read-only audit scope.',
    }),
  }),
  turnstileToken: z.string().min(1, 'Please complete the verification check'),
  honeypot: z.string().max(0).optional().default(''),
});

export type AuditRequestFormValues = z.input<typeof auditRequestSchema>;
export type AuditRequestInput = z.infer<typeof auditRequestSchema>;

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Your name is required').max(100),
  email: z.string().trim().email('Enter a valid email address'),
  company: z.string().trim().max(120).optional().default(''),
  message: z
    .string()
    .trim()
    .min(10, 'Please share a brief summary of your question or stack')
    .max(2000),
  turnstileToken: z.string().min(1, 'Please complete the verification check'),
  honeypot: z.string().max(0).optional().default(''),
});

export type ContactFormValues = z.input<typeof contactSchema>;
export type ContactInput = z.infer<typeof contactSchema>;

export const sampleReportGateSchema = z.object({
  email: z.string().trim().email('Enter a valid email address'),
  company: z.string().trim().max(120).optional().default(''),
  honeypot: z.string().max(0).optional().default(''),
});

export const adminLeadUpdateSchema = z.object({
  id: z.string().min(1),
  status: z.enum(LEAD_STATUSES).optional(),
  adminNotes: z.string().max(4000).optional(),
});
