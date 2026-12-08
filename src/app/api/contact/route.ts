import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { contactSchema } from '@/lib/validation';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';
import { verifyTurnstileToken } from '@/lib/turnstile';
import { sendContactEmails } from '@/lib/mailer';

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request.headers);
    const rate = checkRateLimit(`contact:${ip}`, 6, 10 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        { ok: false, error: 'Too many messages sent. Please try again shortly.' },
        { status: 429 }
      );
    }

    const body = (await request.json()) as Record<string, unknown>;
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: parsed.error.issues[0]?.message || 'Please check your input.',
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

    await prisma.contactInquiry.create({
      data: {
        name: data.name,
        email: data.email,
        company: data.company ?? '',
        message: data.message,
      },
    });

    try {
      await sendContactEmails(data);
    } catch (mailError) {
      console.error('[api/contact] Email send failed:', mailError);
    }

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (err) {
    console.error('[api/contact] Unexpected error:', err);
    return NextResponse.json(
      { ok: false, error: 'Unable to send message right now.' },
      { status: 500 }
    );
  }
}

