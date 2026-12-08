import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import { Section } from '@/components/ui/Section';
import { AdminLeadsTable, type LeadRow } from '@/components/admin/AdminLeadsTable';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Admin',
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    redirect('/admin/login');
  }

  const leads = await prisma.auditLead.findMany({
    orderBy: { createdAt: 'desc' },
  });

  const rows: LeadRow[] = leads.map((lead) => ({
    ...lead,
    createdAt: lead.createdAt.toISOString(),
  }));

  return (
    <Section noBorder>
      <AdminLeadsTable initialLeads={rows} />
    </Section>
  );
}

