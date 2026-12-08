import nodemailer from 'nodemailer';
import type { AuditRequestInput, ContactInput } from './validation';

function getTransporter() {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !user || !pass) {
    return null;
  }

  const port = Number(process.env.SMTP_PORT || '465');
  const secure = process.env.SMTP_SECURE !== 'false';

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });
}

export async function sendAuditRequestEmails(
  leadId: string,
  data: AuditRequestInput
): Promise<{ sent: boolean; reason?: string }> {
  const transporter = getTransporter();
  const from = process.env.MAIL_FROM || process.env.SMTP_USER || 'no-reply@infraenc.example';
  const to = process.env.MAIL_TO || process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'founders@infraenc.example';

  if (!transporter) {
    console.info('[mailer] SMTP credentials not configured; skipped outbound email for lead', leadId);
    return { sent: false, reason: 'SMTP not configured' };
  }

  const internalBody = [
    `New Audit Request (${leadId})`,
    `--------------------------------`,
    `Company: ${data.company}`,
    `Website: ${data.website}`,
    `Contact: ${data.contactName} <${data.contactEmail}>`,
    `Cloud Providers: ${data.cloudProviders.join(', ')}`,
    `Monthly Cloud Bill: ${data.monthlySpendRange}`,
    `Team Size: ${data.teamSize}`,
    `Areas of Interest: ${data.areasOfInterest.join(', ')}`,
    `Access Contact: ${data.accessContact}`,
    `Preferred Call Time: ${data.preferredCallTime}`,
    `Notes:\n${data.notes || '(none)'}`,
  ].join('\n');

  const autoReplyBody = [
    `Hi ${data.contactName},`,
    ``,
    `Thank you for requesting a cloud infrastructure audit from InfraEnc for ${data.company}.`,
    ``,
    `What happens next:`,
    `1. One of our founders will review your request and reply within 24 hours (1 business day).`,
    `2. We will confirm scope and send a fixed-price quote, mutual NDA, and written scope agreement.`,
    `3. Once approved, we share clear read-only access instructions (AWS, Azure, or Google Cloud). We never request write access or modify your environment.`,
    ``,
    `Summary of your request:`,
    `- Cloud providers: ${data.cloudProviders.join(', ')}`,
    `- Focus areas: ${data.areasOfInterest.join(', ')}`,
    `- Preferred call window: ${data.preferredCallTime}`,
    ``,
    `If you have any immediate details to add, simply reply to this email.`,
    ``,
    `Regards,`,
    `InfraEnc`,
    `${process.env.NEXT_PUBLIC_SITE_URL || ''}`,
  ].join('\n');

  await Promise.all([
    transporter.sendMail({
      from,
      to,
      replyTo: data.contactEmail,
      subject: `[InfraEnc Lead] ${data.company} (${data.cloudProviders.join(', ')})`,
      text: internalBody,
    }),
    transporter.sendMail({
      from,
      to: data.contactEmail,
      subject: `We received your audit request — InfraEnc`,
      text: autoReplyBody,
    }),
  ]);

  return { sent: true };
}

export async function sendContactEmails(
  data: ContactInput
): Promise<{ sent: boolean; reason?: string }> {
  const transporter = getTransporter();
  const from = process.env.MAIL_FROM || process.env.SMTP_USER || 'no-reply@infraenc.example';
  const to = process.env.MAIL_TO || process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'founders@infraenc.example';

  if (!transporter) {
    console.info('[mailer] SMTP credentials not configured; skipped outbound contact email');
    return { sent: false, reason: 'SMTP not configured' };
  }

  await Promise.all([
    transporter.sendMail({
      from,
      to,
      replyTo: data.email,
      subject: `[InfraEnc Contact] ${data.name}${data.company ? ` (${data.company})` : ''}`,
      text: `From: ${data.name} <${data.email}>\nCompany: ${data.company || '-'}\n\n${data.message}`,
    }),
    transporter.sendMail({
      from,
      to: data.email,
      subject: `Thanks for contacting InfraEnc`,
      text: `Hi ${data.name},\n\nWe received your message and will reply within 1 business day.\n\nRegards,\nInfraEnc`,
    }),
  ]);

  return { sent: true };
}

