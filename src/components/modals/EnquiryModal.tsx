'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { X } from 'lucide-react';
import { TurnstileWidget } from '@/components/forms/TurnstileWidget';
import { useEnquiryModal } from './EnquiryContext';

const CLOUD_PROVIDERS = [
  'AWS',
  'Azure',
  'Google Cloud',
  'Other / Hybrid',
] as const;

const HELP_OPTIONS = [
  'Cost review',
  'Backups',
  'Monitoring',
  'Reliability',
  'Not sure',
] as const;

export function EnquiryModal() {
  const router = useRouter();
  const { open, defaultArea, closeModal } = useEnquiryModal();

  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [company, setCompany] = useState('');
  const [cloudProviders, setCloudProviders] = useState<string[]>([]);
  const [helpTopic, setHelpTopic] = useState<string>(defaultArea);
  const [consent, setConsent] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setHelpTopic(defaultArea);
  }, [defaultArea]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [open, closeModal]);

  const toggleProvider = (provider: string) => {
    setCloudProviders((prev) =>
      prev.includes(provider)
        ? prev.filter((p) => p !== provider)
        : [...prev, provider]
    );
  };

  const handleTurnstileVerify = useCallback((token: string) => {
    setTurnstileToken(token);
  }, []);

  const handleTurnstileExpire = useCallback(() => {
    setTurnstileToken('');
  }, []);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!contactName.trim() || contactName.trim().length < 2) {
      setError('Enter your name.');
      return;
    }
    if (!contactEmail.trim()) {
      setError('Enter a valid work email.');
      return;
    }
    if (!company.trim() || company.trim().length < 2) {
      setError('Enter your company name.');
      return;
    }
    if (cloudProviders.length === 0) {
      setError('Select at least one cloud provider.');
      return;
    }
    if (!consent) {
      setError('Please confirm you agree to our read-only scope and Privacy Policy.');
      return;
    }
    if (!turnstileToken) {
      setError('Please complete the verification check.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/audit-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          company: company.trim(),
          contactName: contactName.trim(),
          contactEmail: contactEmail.trim(),
          cloudProviders,
          areasOfInterest: [helpTopic],
          notes: `Submitted via quick enquiry modal. Focus: ${helpTopic}`,
          consent: true,
          turnstileToken,
          honeypot,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setError(data.error || 'Could not submit request. Please review fields.');
        return;
      }

      closeModal();
      router.push('/thank-you');
    } catch {
      setError('Network error while submitting request.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy/60 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeModal();
      }}
    >
      <div className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-[12px] border border-hairline bg-white p-6 shadow-xl sm:p-7">
        <div className="flex items-start justify-between gap-4 border-b border-hairline pb-4">
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-accent-text">
              Read-only audit · NDA first
            </p>
            <h2
              id="enquiry-modal-title"
              className="mt-1 text-xl font-semibold tracking-[-0.015em] text-ink"
            >
              Request an audit
            </h2>
          </div>
          <button
            type="button"
            onClick={closeModal}
            aria-label="Close enquiry modal"
            className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-hairline text-ink-secondary hover:bg-soft hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
          <div className="hidden" aria-hidden="true">
            <label htmlFor="modal-honeypot">Leave blank</label>
            <input
              id="modal-honeypot"
              type="text"
              tabIndex={-1}
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="modal-name" className="block text-xs font-medium text-ink">
                Name *
              </label>
              <input
                id="modal-name"
                type="text"
                required
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                placeholder="Kiran Rao"
                className="mt-1 w-full rounded-[8px] border border-border-strong bg-white px-3 py-2 text-sm text-ink"
              />
            </div>

            <div>
              <label htmlFor="modal-email" className="block text-xs font-medium text-ink">
                Work email *
              </label>
              <input
                id="modal-email"
                type="email"
                required
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                placeholder="name@workdomain.in"
                className="mt-1 w-full rounded-[8px] border border-border-strong bg-white px-3 py-2 text-sm text-ink"
              />
            </div>
          </div>

          <div>
            <label htmlFor="modal-company" className="block text-xs font-medium text-ink">
              Company *
            </label>
            <input
              id="modal-company"
              type="text"
              required
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Acme Labs"
              className="mt-1 w-full rounded-[8px] border border-border-strong bg-white px-3 py-2 text-sm text-ink"
            />
          </div>

          <fieldset>
            <legend className="text-xs font-medium text-ink">Cloud provider *</legend>
            <div className="mt-1.5 grid grid-cols-2 gap-2">
              {CLOUD_PROVIDERS.map((provider) => {
                const checked = cloudProviders.includes(provider);
                return (
                  <label
                    key={provider}
                    className={`flex cursor-pointer items-center gap-2 rounded-[8px] border px-3 py-2 text-xs transition-colors ${
                      checked
                        ? 'border-accent bg-accent-tint font-medium text-ink'
                        : 'border-hairline bg-soft/60 text-ink-secondary hover:border-border-strong'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleProvider(provider)}
                      className="h-3.5 w-3.5 accent-[#0A8FA8]"
                    />
                    <span>{provider}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div>
            <label htmlFor="modal-help" className="block text-xs font-medium text-ink">
              What do you need help with?
            </label>
            <select
              id="modal-help"
              value={helpTopic}
              onChange={(e) => setHelpTopic(e.target.value)}
              className="mt-1 w-full rounded-[8px] border border-border-strong bg-white px-3 py-2 text-sm text-ink"
            >
              {HELP_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <label className="flex cursor-pointer items-start gap-2.5 rounded-[8px] border border-hairline bg-soft p-3 text-xs text-ink-secondary">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5 h-4 w-4 accent-[#0A8FA8]"
            />
            <span>
              I agree to the{' '}
              <Link
                href="/legal/privacy"
                onClick={closeModal}
                className="editorial-link text-ink"
              >
                Privacy Policy
              </Link>{' '}
              and read-only audit scope.
            </span>
          </label>

          <TurnstileWidget
            onVerify={handleTurnstileVerify}
            onExpire={handleTurnstileExpire}
          />

          {error && (
            <p
              role="alert"
              className="rounded-[8px] border border-[#FECACA] bg-[#FEF2F2] px-3 py-2 text-xs text-[#991B1B]"
            >
              {error}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
            <Link
              href="/request-audit"
              onClick={closeModal}
              className="font-mono text-[11px] text-ink-muted underline underline-offset-4 hover:text-ink"
            >
              Use detailed intake form →
            </Link>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-[8px] bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover disabled:opacity-60"
            >
              {submitting ? 'Submitting…' : 'Request an audit'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

