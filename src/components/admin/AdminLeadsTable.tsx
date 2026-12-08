'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { LEAD_STATUSES, LEAD_STATUS_LABELS } from '@/lib/validation';

export interface LeadRow {
  id: string;
  createdAt: string;
  company: string;
  website: string;
  cloudProviders: string;
  monthlySpendRange: string;
  teamSize: string;
  areasOfInterest: string;
  contactName: string;
  contactEmail: string;
  accessContact: string;
  preferredCallTime: string;
  notes: string;
  status: string;
  adminNotes: string;
}

function parseJsonList(raw: string): string {
  try {
    const arr = JSON.parse(raw) as unknown;
    return Array.isArray(arr) ? arr.join(', ') : raw;
  } catch {
    return raw;
  }
}

export function AdminLeadsTable({ initialLeads }: { initialLeads: LeadRow[] }) {
  const router = useRouter();
  const [leads, setLeads] = useState<LeadRow[]>(initialLeads);
  const [savingId, setSavingId] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const updateLead = async (
    id: string,
    patch: { status?: string; adminNotes?: string }
  ) => {
    setSavingId(id);
    setMessage(null);
    try {
      const res = await fetch('/api/admin/leads', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, ...patch }),
      });
      if (!res.ok) {
        setMessage('Failed to save update.');
        return;
      }
      const data = (await res.json()) as { lead: LeadRow };
      setLeads((prev) =>
        prev.map((row) =>
          row.id === id
            ? { ...row, status: data.lead.status, adminNotes: data.lead.adminNotes }
            : row
        )
      );
      setMessage('Saved.');
    } catch {
      setMessage('Network error while saving.');
    } finally {
      setSavingId(null);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/auth', { method: 'DELETE' });
    router.push('/admin/login');
    router.refresh();
  };

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-5">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.06em] text-ink-muted">
            Lead Tracker
          </p>
          <h1 className="mt-1 font-serif text-3xl font-medium text-ink">
            Submitted Audit Requests ({leads.length})
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {message && (
            <span className="font-mono text-xs text-accent">{message}</span>
          )}
          <a
            href="/api/admin/leads/export"
            className="rounded-[5px] border border-border-strong bg-elevated px-4 py-2 text-xs font-medium text-ink hover:bg-subtle"
          >
            Export CSV
          </a>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-[5px] border border-hairline bg-paper px-4 py-2 text-xs text-ink-secondary hover:bg-subtle"
          >
            Sign out
          </button>
        </div>
      </div>

      {leads.length === 0 ? (
        <div className="rounded-[6px] border border-hairline bg-elevated p-8 text-sm text-ink-secondary">
          No audit requests submitted yet.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-[6px] border border-hairline bg-elevated">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border-strong bg-subtle/60 text-xs font-medium text-ink-muted">
                <th className="px-4 py-3 font-mono uppercase tracking-[0.06em]">
                  Date
                </th>
                <th className="px-4 py-3 font-mono uppercase tracking-[0.06em]">
                  Company &amp; Contact
                </th>
                <th className="px-4 py-3 font-mono uppercase tracking-[0.06em]">
                  Cloud &amp; Spend
                </th>
                <th className="px-4 py-3 font-mono uppercase tracking-[0.06em]">
                  Status
                </th>
                <th className="px-4 py-3 font-mono uppercase tracking-[0.06em]">
                  Internal Notes
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {leads.map((lead) => (
                <tr key={lead.id} className="align-top">
                  <td className="whitespace-nowrap px-4 py-4 font-mono text-xs text-ink-muted">
                    {lead.createdAt.slice(0, 10)}
                  </td>
                  <td className="min-w-[220px] px-4 py-4">
                    <p className="font-medium text-ink">{lead.company}</p>
                    <p className="font-mono text-xs text-ink-muted">
                      {lead.website}
                    </p>
                    <p className="mt-1.5 text-xs text-ink-secondary">
                      {lead.contactName} · {lead.contactEmail}
                    </p>
                    <p className="mt-0.5 text-xs text-ink-muted">
                      Call: {lead.preferredCallTime}
                    </p>
                    {lead.notes && (
                      <p className="mt-2 rounded-[4px] border border-hairline bg-paper p-2 text-xs text-ink-secondary">
                        {lead.notes}
                      </p>
                    )}
                  </td>
                  <td className="min-w-[190px] px-4 py-4 text-xs text-ink-secondary">
                    <p className="font-medium text-ink">
                      {parseJsonList(lead.cloudProviders)}
                    </p>
                    <p className="mt-1">{lead.monthlySpendRange}</p>
                    <p className="mt-0.5 text-ink-muted">{lead.teamSize}</p>
                    <p className="mt-1 font-mono text-[11px] text-ink-muted">
                      Focus: {parseJsonList(lead.areasOfInterest)}
                    </p>
                  </td>
                  <td className="px-4 py-4">
                    <select
                      aria-label={`Status for ${lead.company}`}
                      value={lead.status}
                      disabled={savingId === lead.id}
                      onChange={(e) =>
                        updateLead(lead.id, { status: e.target.value })
                      }
                      className="rounded-[4px] border border-border-strong bg-paper px-2.5 py-1.5 font-mono text-xs text-ink"
                    >
                      {LEAD_STATUSES.map((status) => (
                        <option key={status} value={status}>
                          {LEAD_STATUS_LABELS[status]}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="min-w-[240px] px-4 py-4">
                    <textarea
                      aria-label={`Admin notes for ${lead.company}`}
                      rows={2}
                      defaultValue={lead.adminNotes}
                      onBlur={(e) => {
                        if (e.target.value !== lead.adminNotes) {
                          updateLead(lead.id, { adminNotes: e.target.value });
                        }
                      }}
                      placeholder="Add follow-up notes (saves on blur)…"
                      className="w-full rounded-[4px] border border-hairline bg-paper px-2.5 py-1.5 text-xs text-ink"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

