'use client';

import { useState } from 'react';
import { FileDown } from 'lucide-react';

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
      setError('Could not process request. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (unlocked) {
    return (
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-[12px] border border-accent-border bg-accent-tint p-5">
        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-accent-text">
            Ready
          </p>
          <p className="mt-0.5 text-sm text-ink">
            Download the complete illustrative sample report PDF.
          </p>
        </div>
        <a
          href="/samples/InfraEnc_Sample_Report.pdf"
          download="InfraEnc_Sample_Report.pdf"
          className="inline-flex items-center gap-2 rounded-[8px] bg-accent px-4 py-2.5 text-sm font-medium text-white hover:bg-accent-hover"
        >
          <FileDown className="h-4 w-4" />
          Download full sample report (PDF)
        </a>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[12px] border border-hairline bg-white p-5 shadow-sm sm:p-6"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-md">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-accent-text">
            Full PDF Copy
          </p>
          <p className="mt-1 text-sm text-ink-secondary">
            Enter your work email to download the complete PDF sample report.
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
              placeholder="name@workdomain.in"
              className="mt-1 w-full rounded-[8px] border border-border-strong bg-white px-3 py-2 text-sm text-ink"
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
              placeholder="Optional"
              className="mt-1 w-full rounded-[8px] border border-border-strong bg-white px-3 py-2 text-sm text-ink"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-[8px] bg-accent px-4 py-2 text-sm font-medium text-white hover:bg-accent-hover disabled:opacity-60"
          >
            <FileDown className="h-4 w-4" />
            {loading ? 'Preparing…' : 'Download full sample report (PDF)'}
          </button>
        </div>
      </div>
      {error && <p className="mt-2 text-xs text-[#991B1B]">{error}</p>}
    </form>
  );
}
