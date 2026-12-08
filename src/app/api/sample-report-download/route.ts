import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { sampleReportGateSchema } from '@/lib/validation';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';
import { sampleReport } from '@content/sample-report.data';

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

export async function GET() {
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>InfraEnc — Illustrative Sample Audit Report</title>
<style>
  body { font-family: Georgia, serif; max-width: 860px; margin: 40px auto; padding: 0 24px; color: #14171F; line-height: 1.6; }
  .banner { font-family: monospace; background: #E5F2EE; border: 1px solid #B3D9CE; color: #0E7C66; padding: 8px 12px; display: inline-block; font-size: 12px; text-transform: uppercase; letter-spacing: 0.06em; }
  h1, h2 { font-weight: 500; }
  table { width: 100%; border-collapse: collapse; margin: 20px 0; font-family: -apple-system, sans-serif; font-size: 14px; }
  th, td { border-bottom: 1px solid #E3DFD6; padding: 10px 8px; text-align: left; vertical-align: top; }
  th { font-family: monospace; font-size: 11px; text-transform: uppercase; color: #616773; }
</style>
</head>
<body>
  <div class="banner">${sampleReport.bannerLabel}</div>
  <h1>InfraEnc Sample Infrastructure Audit Report</h1>
  <p><strong>Report ID:</strong> ${sampleReport.meta.reportId}<br/>
  <strong>Client (Fictional):</strong> ${sampleReport.meta.fictionalClient}<br/>
  <strong>Environment:</strong> ${sampleReport.meta.environment}</p>
  <h2>Executive Summary</h2>
  ${sampleReport.executiveSummary.map((p) => `<p>${p}</p>`).join('')}
  <h2>Findings</h2>
  <table>
    <thead><tr><th>ID</th><th>Severity</th><th>Pillar</th><th>Finding</th><th>Recommendation</th></tr></thead>
    <tbody>
      ${sampleReport.findings
        .map(
          (f) =>
            `<tr><td>${f.id}</td><td>${f.severity}</td><td>${f.pillar}</td><td><strong>${f.title}</strong><br/><small>${f.resource}</small><br/>${f.observation}</td><td>${f.recommendation}</td></tr>`
        )
        .join('')}
    </tbody>
  </table>
  <h2>Cost Savings Map</h2>
  <table>
    <thead><tr><th>Ref</th><th>Change</th><th>Current</th><th>Est. Savings</th></tr></thead>
    <tbody>
      ${sampleReport.costSavingsMap
        .map(
          (s) =>
            `<tr><td>${s.id}</td><td><strong>${s.item}</strong><br/>${s.action}</td><td>${s.currentMonthlyUsd}</td><td>${s.estimatedSavingsUsd}</td></tr>`
        )
        .join('')}
    </tbody>
  </table>
</body>
</html>`;

  return new NextResponse(html, {
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Content-Disposition':
        'attachment; filename="InfraEnc-Illustrative-Sample-Report.html"',
    },
  });
}

