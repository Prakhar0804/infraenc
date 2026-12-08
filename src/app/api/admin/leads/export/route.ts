import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { isAdminAuthenticated } from '@/lib/admin-auth';

function csvCell(value: string): string {
  const escaped = value.replace(/"/g, '""');
  return `"${escaped}"`;
}

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const leads = await prisma.auditLead.findMany({
    orderBy: { createdAt: 'desc' },
  });

  const headers = [
    'ID',
    'CreatedAt',
    'Company',
    'Website',
    'CloudProviders',
    'MonthlySpendRange',
    'TeamSize',
    'AreasOfInterest',
    'ContactName',
    'ContactEmail',
    'AccessContact',
    'PreferredCallTime',
    'Status',
    'ClientNotes',
    'AdminNotes',
  ];

  const rows = leads.map((lead) =>
    [
      lead.id,
      lead.createdAt.toISOString(),
      lead.company,
      lead.website,
      lead.cloudProviders,
      lead.monthlySpendRange,
      lead.teamSize,
      lead.areasOfInterest,
      lead.contactName,
      lead.contactEmail,
      lead.accessContact,
      lead.preferredCallTime,
      lead.status,
      lead.notes,
      lead.adminNotes,
    ]
      .map((cell) => csvCell(String(cell)))
      .join(',')
  );

  const csv = [headers.join(','), ...rows].join('\r\n');

  return new NextResponse(csv, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': 'attachment; filename="infraenc-leads.csv"',
    },
  });
}

