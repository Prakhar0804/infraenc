import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { sampleReportGateSchema } from '@/lib/validation';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request.headers);
    const rate = checkRateLimit(`sample:${ip}`, 10, 10 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        { ok: false, error: 'Too many requests. Please try again later.' },
        { status: 429 }
      );
    }

    const body = (await request.json()) as Record<string, unknown>;
    const parsed = sampleReportGateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message || 'Invalid email.' },
        { status: 400 }
      );
    }

    if (parsed.data.honeypot) {
      return NextResponse.json({ ok: true });
    }

    await prisma.sampleReportRequest.create({
      data: {
        email: parsed.data.email,
        company: parsed.data.company ?? '',
      },
    });

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Unable to process request.' },
      { status: 500 }
    );
  }
}

export function GET(request: Request) {
  return NextResponse.redirect(
    new URL('/samples/InfraEnc_Sample_Report.pdf', request.url)
  );
}
