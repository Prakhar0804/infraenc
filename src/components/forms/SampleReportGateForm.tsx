'use client';

import { useState } from 'react';
import { FileDown } from 'lucide-react';

export function SampleReportGateForm({
  gated,
  pdfPath,
}: {
  gated: boolean;
  pdfPath: string;
}) {
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [unlockedUrl, setUnlockedUrl] = useState<string | null>(null);

  if (!gated) {
    return (
      <a
        href={pdfPath}
        download
        className="inline-flex items-center gap-2 rounded-[12px] bg-cyan px-6 py-3.5 text-sm font-semibold text-dark hover:bg-cyan-hover"
      >
        <FileDown className="h-4 w-4" />
        <span>Download full sample (PDF)</span>
      </a>
    );
  }

  if (unlockedUrl) {
    return (
      <div className="rounded-[18px] border border-cyan/40 bg-dark-card p-6">
        <p className="text-sm font-semibold text-white">
          Your sample PDF is ready:
        </p>
        <a
          href={unlockedUrl}
          download
          className="mt-4 inline-flex items-center gap-2 rounded-[12px] bg-cyan px-6 py-3 text-sm font-semibold text-dark hover:bg-cyan-hover"
        >
          <FileDown className="h-4 w-4" />
          <span>Download full sample (PDF)</span>
        </a>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!email.includes('@')) {
      setError('Enter a valid work email address.');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('/api/sample-report-download', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim(),
          company: company.trim(),
          honeypot,
        }),
      });
      const data = (await res.json()) as {
        downloadUrl?: string;
        error?: string;
      };
      if (!res.ok) {
        setError(data.error || 'Could not unlock download.');
        return;
      }
      setUnlockedUrl(data.downloadUrl || pdfPath);
    } catch {
      setError('Network error while preparing PDF.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-[20px] border border-dark-border bg-dark-card p-6"
      noValidate
    >
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        className="sr-only"
        aria-hidden="true"
      />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="sample-email" className="block text-xs font-medium text-ink-on-dark-muted">
            Work email *
          </label>
          <input
            id="sample-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className="mt-1.5 w-full rounded-[12px] border border-dark-border bg-dark px-3.5 py-2.5 text-sm text-white placeholder:text-ink-on-dark-muted/60 focus:border-cyan focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="sample-company" className="block text-xs font-medium text-ink-on-dark-muted">
            Company (optional)
          </label>
          <input
            id="sample-company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Acme Labs"
            className="mt-1.5 w-full rounded-[12px] border border-dark-border bg-dark px-3.5 py-2.5 text-sm text-white placeholder:text-ink-on-dark-muted/60 focus:border-cyan focus:outline-none"
          />
        </div>
      </div>

      {error && (
        <p role="alert" className="text-xs text-[#FCA5A5]">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="inline-flex items-center gap-2 rounded-[12px] bg-cyan px-6 py-3 text-sm font-semibold text-dark transition-colors hover:bg-cyan-hover disabled:opacity-60"
      >
        <FileDown className="h-4 w-4" />
        <span>{loading ? 'Preparing PDF…' : 'Download full sample (PDF)'}</span>
      </button>
    </form>
  );
}

