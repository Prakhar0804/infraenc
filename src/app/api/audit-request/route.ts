import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auditRequestSchema } from '@/lib/validation';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';
import { verifyTurnstileToken } from '@/lib/turnstile';
import { sendAuditRequestEmails } from '@/lib/mailer';

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request.headers);
    const rate = checkRateLimit(`audit:${ip}`, 5, 10 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          ok: false,
          error: 'Too many requests from this IP. Please wait a few minutes before trying again.',
        },
        { status: 429 }
      );
    }

    const body = (await request.json()) as Record<string, unknown>;
    const parsed = auditRequestSchema.safeParse(body);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        {
          ok: false,
          error: firstIssue?.message || 'Please review the required fields.',
        },
        { status: 400 }
      );
    }

    const data = parsed.data;

    if (data.honeypot) {
      return NextResponse.json({ ok: true });
    }

    const turnstile = await verifyTurnstileToken(data.turnstileToken, ip);
    if (!turnstile.success) {
      return NextResponse.json(
        { ok: false, error: turnstile.error || 'Verification failed.' },
        { status: 400 }
      );
    }

    const lead = await prisma.auditLead.create({
      data: {
        company: data.company,
        website: data.website,
        cloudProviders: JSON.stringify(data.cloudProviders),
        monthlySpendRange: data.monthlySpendRange,
        teamSize: data.teamSize,
        areasOfInterest: JSON.stringify(data.areasOfInterest),
        contactName: data.contactName,
        contactEmail: data.contactEmail,
        accessContact: data.accessContact,
        preferredCallTime: data.preferredCallTime,
        notes: data.notes ?? '',
        status: 'NEW',
      },
    });

    try {
      await sendAuditRequestEmails(lead.id, data);
    } catch (mailError) {
      console.error('[api/audit-request] Email send failed:', mailError);
    }

    return NextResponse.json({ ok: true, id: lead.id }, { status: 201 });
  } catch (err) {
    console.error('[api/audit-request] Unexpected error:', err);
    return NextResponse.json(
      { ok: false, error: 'Unable to submit request right now.' },
      { status: 500 }
    );
  }
}

