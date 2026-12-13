'use client';

import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react';
import {
  CLOUD_PROVIDERS,
  MONTHLY_SPEND_RANGES,
  TEAM_SIZE_RANGES,
  AUDIT_INTEREST_AREAS,
} from '@/lib/validation';
import { TurnstileWidget } from './TurnstileWidget';

export function AuditRequestForm() {
  const router = useRouter();

  const [step, setStep] = useState<1 | 2>(1);
  const [company, setCompany] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [cloudProviders, setCloudProviders] = useState<string[]>([]);

  const [contactName, setContactName] = useState('');
  const [monthlySpendRange, setMonthlySpendRange] = useState('');
  const [teamSize, setTeamSize] = useState('');
  const [areasOfInterest, setAreasOfInterest] = useState<string[]>([]);
  const [notes, setNotes] = useState('');
  const [consent, setConsent] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const toggleItem = (list: string[], value: string, setter: (v: string[]) => void) => {
    setter(
      list.includes(value)
        ? list.filter((item) => item !== value)
        : [...list, value]
    );
  };

  const handleTurnstileVerify = useCallback((token: string) => {
    setTurnstileToken(token);
  }, []);

  const nextStep = () => {
    setError(null);
    if (company.trim().length < 2) {
      setError('Please enter your company name.');
      return;
    }
    if (!contactEmail.includes('@') || contactEmail.trim().length < 5) {
      setError('Please enter a valid work email address.');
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

    if (!consent) {
      setError('Please agree to the privacy terms and read-only audit scope.');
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
          contactEmail: contactEmail.trim(),
          cloudProviders,
          contactName: contactName.trim(),
          monthlySpendRange,
          teamSize,
          areasOfInterest,
          notes: notes.trim(),
          consent: true,
          turnstileToken,
          honeypot,
        }),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(json.error || 'Could not submit request.');
        return;
      }
      router.push('/thank-you');
    } catch {
      setError('Network error while submitting.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="overflow-hidden rounded-[22px] border border-light-border bg-white shadow-lg">
      {/* Progress Header */}
      <div className="flex items-center justify-between border-b border-light-border bg-tinted px-6 py-4">
        <p className="font-mono text-xs font-semibold text-dark">
          Step {step} of 2 · {step === 1 ? 'Core environment' : 'Optional details & send'}
        </p>
        <div className="flex items-center gap-1.5">
          <span className={`h-2 w-7 rounded-full ${step >= 1 ? 'bg-dark' : 'bg-light-border'}`} />
          <span className={`h-2 w-7 rounded-full ${step === 2 ? 'bg-cyan' : 'bg-light-border'}`} />
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-6 sm:p-8" noValidate>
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
          <div className="space-y-5">
            <div>
              <label htmlFor="audit-company" className="block text-xs font-semibold text-dark">
                Company name *
              </label>
              <input
                id="audit-company"
                type="text"
                required
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Acme Software Ltd"
                className="mt-1.5 w-full rounded-[12px] border border-light-border bg-tinted/40 px-4 py-3 text-sm text-dark focus:border-cyan focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="audit-email" className="block text-xs font-semibold text-dark">
                Work email *
              </label>
              <input
                id="audit-email"
                type="email"
                required
                value={contactEmail}
                onChange={(e) => setContactEmail(e.target.value)}
                placeholder="you@company.com"
                className="mt-1.5 w-full rounded-[12px] border border-light-border bg-tinted/40 px-4 py-3 text-sm text-dark focus:border-cyan focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <span className="block text-xs font-semibold text-dark">
                Cloud providers *
              </span>
              <div className="mt-2 grid grid-cols-2 gap-2.5">
                {CLOUD_PROVIDERS.map((provider) => {
                  const active = cloudProviders.includes(provider);
                  return (
                    <label
                      key={provider}
                      className={`flex cursor-pointer items-center gap-2 rounded-[12px] border px-3.5 py-3 text-xs font-medium transition-colors ${
                        active
                          ? 'border-dark bg-dark text-white'
                          : 'border-light-border bg-white text-dark hover:border-cyan-ink'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={active}
                        onChange={() =>
                          toggleItem(cloudProviders, provider, setCloudProviders)
                        }
                        className="h-4 w-4 accent-cyan"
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

            <div className="flex items-center justify-between pt-2">
              <p className="inline-flex items-center gap-1.5 font-mono text-[11px] text-ink-secondary">
                <ShieldCheck className="h-4 w-4 text-cyan-ink" />
                Read-only · NDA first
              </p>
              <button
                type="button"
                onClick={nextStep}
                className="inline-flex items-center gap-1.5 rounded-[12px] bg-cyan px-6 py-3 text-sm font-semibold text-dark hover:bg-cyan-hover"
              >
                <span>Continue</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="audit-name" className="block text-xs font-semibold text-dark">
                  Your name (optional)
                </label>
                <input
                  id="audit-name"
                  type="text"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="Kiran Rao"
                  className="mt-1.5 w-full rounded-[12px] border border-light-border bg-tinted/40 px-4 py-2.5 text-sm text-dark focus:border-cyan focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="audit-team" className="block text-xs font-semibold text-dark">
                  Team size (optional)
                </label>
                <select
                  id="audit-team"
                  value={teamSize}
                  onChange={(e) => setTeamSize(e.target.value)}
                  className="mt-1.5 w-full rounded-[12px] border border-light-border bg-tinted/40 px-4 py-2.5 text-sm text-dark focus:border-cyan focus:bg-white focus:outline-none"
                >
                  <option value="">Prefer not to say</option>
                  {TEAM_SIZE_RANGES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="audit-spend" className="block text-xs font-semibold text-dark">
                Monthly cloud spend (optional)
              </label>
              <select
                id="audit-spend"
                value={monthlySpendRange}
                onChange={(e) => setMonthlySpendRange(e.target.value)}
                className="mt-1.5 w-full rounded-[12px] border border-light-border bg-tinted/40 px-4 py-2.5 text-sm text-dark focus:border-cyan focus:bg-white focus:outline-none"
              >
                <option value="">Not sure / share on call</option>
                {MONTHLY_SPEND_RANGES.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <span className="block text-xs font-semibold text-dark">
                Focus areas (optional)
              </span>
              <div className="mt-2 flex flex-wrap gap-2">
                {AUDIT_INTEREST_AREAS.map((area) => {
                  const active = areasOfInterest.includes(area.label);
                  return (
                    <button
                      key={area.id}
                      type="button"
                      onClick={() =>
                        toggleItem(areasOfInterest, area.label, setAreasOfInterest)
                      }
                      className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? 'border-dark bg-dark text-white'
                          : 'border-light-border bg-white text-dark hover:border-cyan-ink'
                      }`}
                    >
                      {area.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label htmlFor="audit-notes" className="block text-xs font-semibold text-dark">
                Notes (optional)
              </label>
              <textarea
                id="audit-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Account count, regions, or immediate reliability concern"
                className="mt-1.5 w-full rounded-[12px] border border-light-border bg-tinted/40 px-4 py-2.5 text-sm text-dark focus:border-cyan focus:bg-white focus:outline-none"
              />
            </div>

            <label className="flex cursor-pointer items-start gap-2.5 rounded-[12px] border border-light-border bg-tinted/50 p-3.5 text-xs text-ink-body">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-cyan"
              />
              <span>
                I agree to the{' '}
                <Link href="/legal/privacy" className="font-medium text-cyan-ink underline">
                  Privacy Policy
                </Link>{' '}
                and strictly read-only audit scope.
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

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => {
                  setError(null);
                  setStep(1);
                }}
                className="inline-flex items-center gap-1 rounded-[10px] border border-light-border px-4 py-2.5 text-xs font-medium text-dark hover:bg-tinted"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back</span>
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="rounded-[12px] bg-cyan px-6 py-3 text-sm font-semibold text-dark hover:bg-cyan-hover disabled:opacity-60"
              >
                {submitting ? 'Submitting…' : 'Request an audit'}
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
