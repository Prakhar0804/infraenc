'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { X, ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react';
import { TurnstileWidget } from '@/components/forms/TurnstileWidget';
import { useAuditModal } from './AuditModalContext';

const PROVIDERS = ['AWS', 'Azure', 'Google Cloud', 'Other / Hybrid'] as const;
const HELP_TOPICS = [
  'Cost review',
  'Backups',
  'Monitoring',
  'Reliability',
  'Not sure',
] as const;

export function AuditEnquiryModal() {
  const router = useRouter();
  const { open, defaultArea, closeModal } = useAuditModal();

  const [step, setStep] = useState<1 | 2>(1);
  const [contactEmail, setContactEmail] = useState('');
  const [company, setCompany] = useState('');
  const [cloudProviders, setCloudProviders] = useState<string[]>([]);
  const [contactName, setContactName] = useState('');
  const [helpTopic, setHelpTopic] = useState<string>(defaultArea);
  const [notes, setNotes] = useState('');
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
    setStep(1);
    setError(null);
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

  if (!open) return null;

  const handleNextStep = () => {
    setError(null);
    if (!contactEmail.includes('@') || contactEmail.trim().length < 5) {
      setError('Enter a valid work email address.');
      return;
    }
    if (company.trim().length < 2) {
      setError('Enter your company name.');
      return;
    }
    if (cloudProviders.length === 0) {
      setError('Select at least one cloud provider.');
      return;
    }
    setStep(2);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (contactName.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!consent) {
      setError('Please agree to the privacy terms and read-only scope.');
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
          areasOfInterest: helpTopic ? [helpTopic] : ['Not sure'],
          notes: notes.trim() || `Submitted via 2-step modal (${helpTopic})`,
          consent: true,
          turnstileToken,
          honeypot,
        }),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(json.error || 'Could not submit your request. Please retry.');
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-deep/75 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="r4-modal-title"
    >
      <div
        className="fixed inset-0"
        onClick={closeModal}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-lg overflow-hidden rounded-[22px] border border-light-border bg-white shadow-2xl">
        {/* Dark Navy Header Band */}
        <div className="flex items-start justify-between gap-4 bg-dark px-6 py-5 text-white">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-cyan">
              Step {step} of 2 · Read-only audit
            </p>
            <h2
              id="r4-modal-title"
              className="mt-1 font-heading text-xl font-bold text-white"
            >
              Request a fixed-scope audit
            </h2>
          </div>
          <button
            type="button"
            onClick={closeModal}
            aria-label="Close audit modal"
            className="rounded-[10px] border border-dark-border p-1.5 text-ink-on-dark-muted hover:border-cyan hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Step Progress Bar */}
        <div className="h-1 w-full bg-tinted">
          <div
            className={`h-full bg-cyan transition-all duration-200 ${
              step === 1 ? 'w-1/2' : 'w-full'
            }`}
          />
        </div>

        <form onSubmit={handleSubmit} className="p-6" noValidate>
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
            className="sr-only"
            aria-hidden="true"
          />

          {step === 1 ? (
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="r4-modal-email"
                  className="block text-xs font-semibold text-ink"
                >
                  Work email *
                </label>
                <input
                  id="r4-modal-email"
                  type="email"
                  required
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="mt-1.5 w-full rounded-[12px] border border-light-border bg-tinted/40 px-3.5 py-2.5 text-sm text-ink focus:border-cyan focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="r4-modal-company"
                  className="block text-xs font-semibold text-ink"
                >
                  Company *
                </label>
                <input
                  id="r4-modal-company"
                  type="text"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Acme Software Pvt Ltd"
                  className="mt-1.5 w-full rounded-[12px] border border-light-border bg-tinted/40 px-3.5 py-2.5 text-sm text-ink focus:border-cyan focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <span className="block text-xs font-semibold text-ink">
                  Cloud provider *
                </span>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {PROVIDERS.map((provider) => {
                    const checked = cloudProviders.includes(provider);
                    return (
                      <label
                        key={provider}
                        className={`flex cursor-pointer items-center gap-2 rounded-[12px] border px-3 py-2.5 text-xs font-medium transition-colors ${
                          checked
                            ? 'border-dark bg-dark text-white'
                            : 'border-light-border bg-white text-ink hover:border-cyan-ink'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleProvider(provider)}
                          className="h-3.5 w-3.5 accent-cyan"
                        />
                        <span>{provider}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-[#991B1B]">
                  {error}
                </p>
              )}

              <div className="flex items-center justify-between gap-3 border-t border-light-border pt-4">
                <Link
                  href="/request-audit"
                  onClick={closeModal}
                  className="font-mono text-xs text-cyan-ink hover:underline"
                >
                  Use full form →
                </Link>
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="inline-flex items-center gap-1.5 rounded-[12px] bg-cyan px-5 py-2.5 text-sm font-semibold text-dark transition-colors hover:bg-cyan-hover"
                >
                  <span>Continue</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="r4-modal-name"
                    className="block text-xs font-semibold text-ink"
                  >
                    Your name *
                  </label>
                  <input
                    id="r4-modal-name"
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Kiran Rao"
                    className="mt-1.5 w-full rounded-[12px] border border-light-border bg-tinted/40 px-3.5 py-2.5 text-sm text-ink focus:border-cyan focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="r4-modal-topic"
                    className="block text-xs font-semibold text-ink"
                  >
                    Primary focus
                  </label>
                  <select
                    id="r4-modal-topic"
                    value={helpTopic}
                    onChange={(e) => setHelpTopic(e.target.value)}
                    className="mt-1.5 w-full rounded-[12px] border border-light-border bg-tinted/40 px-3.5 py-2.5 text-sm text-ink focus:border-cyan focus:bg-white focus:outline-none"
                  >
                    {HELP_TOPICS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="r4-modal-notes"
                  className="block text-xs font-semibold text-ink"
                >
                  Optional context
                </label>
                <input
                  id="r4-modal-notes"
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Account count, rough spend, or urgent concern"
                  className="mt-1.5 w-full rounded-[12px] border border-light-border bg-tinted/40 px-3.5 py-2.5 text-sm text-ink focus:border-cyan focus:bg-white focus:outline-none"
                />
              </div>

              <label className="flex cursor-pointer items-start gap-2.5 rounded-[12px] border border-light-border bg-tinted/50 p-3 text-xs text-ink-body">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-cyan"
                />
                <span>
                  I agree to the{' '}
                  <Link
                    href="/legal/privacy"
                    onClick={closeModal}
                    className="font-medium text-cyan-ink underline"
                  >
                    Privacy Policy
                  </Link>{' '}
                  and strictly read-only audit scope (NDA signed before work).
                </span>
              </label>

              <div>
                <TurnstileWidget onVerify={handleTurnstileVerify} />
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-[#991B1B]">
                  {error}
                </p>
              )}

              <div className="flex items-center justify-between gap-3 border-t border-light-border pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setError(null);
                    setStep(1);
                  }}
                  className="inline-flex items-center gap-1 rounded-[10px] border border-light-border px-3.5 py-2 text-xs font-medium text-ink hover:bg-tinted"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Back</span>
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="rounded-[12px] bg-cyan px-5 py-2.5 text-sm font-semibold text-dark transition-colors hover:bg-cyan-hover disabled:opacity-60"
                >
                  {submitting ? 'Submitting…' : 'Request an audit'}
                </button>
              </div>
            </div>
          )}

          <p className="mt-4 flex items-center justify-center gap-1.5 font-mono text-[11px] text-ink-secondary">
            <ShieldCheck className="h-3.5 w-3.5 text-cyan-ink" />
            <span>Fixed price quote in 24h · Access dropped in 2 days</span>
          </p>
        </form>
      </div>
    </div>
  );
}

