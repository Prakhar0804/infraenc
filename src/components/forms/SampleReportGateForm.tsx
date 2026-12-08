'use client';

import { useState } from 'react';
import { Printer } from 'lucide-react';

export function SampleReportGateForm() {
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch('/api/sample-report-download', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, company, honeypot: '' }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error || 'Enter a valid email address.');
        return;
      }
      setUnlocked(true);
    } catch {
      setError('Could not process request. You can still read the full report below.');
    } finally {
      setLoading(false);
    }
  };

  if (unlocked) {
    return (
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-[6px] border border-accent-border bg-accent-tint p-5">
        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-accent">
            Download ready
          </p>
          <p className="mt-1 text-sm text-ink">
            Use the print-ready PDF button or download the clean HTML copy for offline sharing.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-[5px] bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-hover"
          >
            <Printer className="h-4 w-4" />
            Save / Print as PDF
          </button>
          <a
            href="/api/sample-report-download"
            download="InfraEnc-Illustrative-Sample-Report.html"
            className="inline-flex items-center rounded-[5px] border border-border-strong bg-paper px-4 py-2 text-sm font-medium text-ink hover:bg-subtle"
          >
            Download offline copy (.html)
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[6px] border border-hairline bg-elevated p-5 sm:p-6"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-md">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-ink-muted">
            Optional offline copy
          </p>
          <p className="mt-1 text-sm text-ink-secondary">
            You can read the entire illustrative report below immediately. Want a printable PDF / offline copy to share with your co-founder? Enter your work email.
          </p>
        </div>

        <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-end">
          <div className="flex-1">
            <label htmlFor="sample-email" className="block text-xs font-medium text-ink">
              Work email
            </label>
            <input
              id="sample-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="founder@company.com"
              className="mt-1 w-full rounded-[4px] border border-border-strong bg-paper px-3 py-2 text-sm text-ink"
            />
          </div>
          <div className="flex-1">
            <label htmlFor="sample-company" className="block text-xs font-medium text-ink">
              Company (optional)
            </label>
            <input
              id="sample-company"
              type="text"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Company name"
              className="mt-1 w-full rounded-[4px] border border-border-strong bg-paper px-3 py-2 text-sm text-ink"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="rounded-[5px] bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-hover disabled:opacity-60"
          >
            {loading ? 'Preparing…' : 'Get printable copy'}
          </button>
        </div>
      </div>
      {error && <p className="mt-2 text-xs text-[#8C1D18]">{error}</p>}
    </form>
  );
}

