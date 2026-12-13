'use client';

import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  auditRequestSchema,
  type AuditRequestFormValues,
  type AuditRequestInput,
  CLOUD_PROVIDERS,
  MONTHLY_SPEND_RANGES,
  TEAM_SIZE_RANGES,
  AUDIT_INTEREST_AREAS,
} from '@/lib/validation';
import { TurnstileWidget } from './TurnstileWidget';

const STEP_TITLES = [
  '1. Basics (required)',
  '2. Optional context & submit',
] as const;

export function AuditRequestForm() {
  const router = useRouter();
  const [step, setStep] = useState<0 | 1>(0);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm<AuditRequestFormValues, unknown, AuditRequestInput>({
    resolver: zodResolver(auditRequestSchema),
    defaultValues: {
      company: '',
      contactEmail: '',
      cloudProviders: [],
      website: '',
      monthlySpendRange: '',
      teamSize: '',
      areasOfInterest: [],
      contactName: '',
      accessContact: '',
      preferredCallTime: '',
      notes: '',
      consent: undefined as unknown as true,
      turnstileToken: '',
      honeypot: '',
    },
  });

  const selectedProviders = watch('cloudProviders');
  const selectedAreas = watch('areasOfInterest') ?? [];

  const toggleArrayValue = (
    field: 'cloudProviders' | 'areasOfInterest',
    value: string
  ) => {
    const current = field === 'cloudProviders' ? selectedProviders : selectedAreas;
    const next = current.includes(value)
      ? current.filter((item) => item !== value)
      : [...current, value];
    setValue(field, next, { shouldValidate: true });
  };

  const handleTurnstileVerify = useCallback(
    (token: string) => {
      setValue('turnstileToken', token, { shouldValidate: true });
    },
    [setValue]
  );

  const handleTurnstileExpire = useCallback(() => {
    setValue('turnstileToken', '', { shouldValidate: true });
  }, [setValue]);

  const handleNext = async () => {
    setServerError(null);
    const ok = await trigger(['company', 'contactEmail', 'cloudProviders']);
    if (ok) setStep(1);
  };

  const onSubmit = async (values: AuditRequestInput) => {
    setServerError(null);
    try {
      const res = await fetch('/api/audit-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      const payload = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !payload.ok) {
        setServerError(
          payload.error || 'Could not submit your request. Please check your entries.'
        );
        return;
      }

      router.push('/thank-you');
    } catch {
      setServerError('Network error while submitting your request. Please try again.');
    }
  };

  return (
    <div className="rounded-[12px] border border-hairline bg-white p-6 shadow-sm sm:p-8">
      <div
        aria-label="Form progress"
        className="mb-6 grid grid-cols-2 gap-2 border-b border-hairline pb-4"
      >
        {STEP_TITLES.map((label, index) => {
          const active = index === step;
          const completed = index < step;
          return (
            <button
              key={label}
              type="button"
              onClick={() => {
                if (index < step) setStep(index as 0 | 1);
              }}
              disabled={index > step}
              className={`rounded-[8px] border px-3 py-2 text-left font-mono text-xs transition-colors ${
                active
                  ? 'border-accent bg-accent-tint font-medium text-accent-text'
                  : completed
                    ? 'border-hairline bg-soft text-ink hover:border-border-strong'
                    : 'border-transparent bg-soft/50 text-ink-muted'
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        <div className="hidden" aria-hidden="true">
          <label htmlFor="honeypot">Leave blank</label>
          <input
            id="honeypot"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register('honeypot')}
          />
        </div>

        {/* STEP 1 — Only Company, Work Email, Cloud Provider */}
        {step === 0 && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="company" className="block text-sm font-medium text-ink">
                  Company <span className="text-[#8C1D18]">*</span>
                </label>
                <input
                  id="company"
                  type="text"
                  placeholder="Acme Labs"
                  {...register('company')}
                  className="mt-1.5 w-full rounded-[8px] border border-border-strong bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted"
                />
                {errors.company && (
                  <p className="mt-1 text-xs text-[#991B1B]">{errors.company.message}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contactEmail"
                  className="block text-sm font-medium text-ink"
                >
                  Work email <span className="text-[#991B1B]">*</span>
                </label>
                <input
                  id="contactEmail"
                  type="email"
                  placeholder="name@workdomain.in"
                  {...register('contactEmail')}
                  className="mt-1.5 w-full rounded-[8px] border border-border-strong bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted"
                />
                {errors.contactEmail && (
                  <p className="mt-1 text-xs text-[#991B1B]">
                    {errors.contactEmail.message}
                  </p>
                )}
              </div>
            </div>

            <fieldset>
              <legend className="text-sm font-medium text-ink">
                Cloud provider(s) <span className="text-[#991B1B]">*</span>
              </legend>
              <div className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {CLOUD_PROVIDERS.map((provider) => {
                  const checked = selectedProviders.includes(provider);
                  return (
                    <label
                      key={provider}
                      className={`flex cursor-pointer items-center gap-2.5 rounded-[8px] border px-3 py-2.5 text-sm transition-colors ${
                        checked
                          ? 'border-accent bg-accent-tint font-medium text-ink'
                          : 'border-hairline bg-soft/60 text-ink-secondary hover:border-border-strong'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleArrayValue('cloudProviders', provider)}
                        className="h-4 w-4 accent-[#0A8FA8]"
                      />
                      <span>{provider}</span>
                    </label>
                  );
                })}
              </div>
              {errors.cloudProviders && (
                <p className="mt-1.5 text-xs text-[#991B1B]">
                  {errors.cloudProviders.message}
                </p>
              )}
            </fieldset>
          </div>
        )}

        {/* STEP 2 — Optional details + Consent + Turnstile */}
        {step === 1 && (
          <div className="space-y-5">
            <p className="font-mono text-xs text-ink-muted">
              All fields below are optional—skip straight to the confirmation box if you prefer.
            </p>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contactName" className="block text-sm font-medium text-ink">
                  Your name
                </label>
                <input
                  id="contactName"
                  type="text"
                  {...register('contactName')}
                  className="mt-1.5 w-full rounded-[8px] border border-border-strong bg-white px-3.5 py-2 text-sm text-ink"
                />
              </div>
              <div>
                <label htmlFor="website" className="block text-sm font-medium text-ink">
                  Website
                </label>
                <input
                  id="website"
                  type="text"
                  placeholder="https://"
                  {...register('website')}
                  className="mt-1.5 w-full rounded-[8px] border border-border-strong bg-white px-3.5 py-2 text-sm text-ink"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="monthlySpendRange"
                  className="block text-sm font-medium text-ink"
                >
                  Monthly cloud spend
                </label>
                <select
                  id="monthlySpendRange"
                  {...register('monthlySpendRange')}
                  className="mt-1.5 w-full rounded-[8px] border border-border-strong bg-white px-3.5 py-2 text-sm text-ink"
                >
                  <option value="">Skip / Select range</option>
                  {MONTHLY_SPEND_RANGES.map((range) => (
                    <option key={range} value={range}>
                      {range}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="teamSize" className="block text-sm font-medium text-ink">
                  Team size
                </label>
                <select
                  id="teamSize"
                  {...register('teamSize')}
                  className="mt-1.5 w-full rounded-[8px] border border-border-strong bg-white px-3.5 py-2 text-sm text-ink"
                >
                  <option value="">Skip / Select size</option>
                  {TEAM_SIZE_RANGES.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <fieldset>
              <legend className="text-sm font-medium text-ink">
                Priority areas (optional)
              </legend>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {AUDIT_INTEREST_AREAS.map((area) => {
                  const checked = selectedAreas.includes(area.id);
                  return (
                    <label
                      key={area.id}
                      className={`flex cursor-pointer items-center gap-2.5 rounded-[8px] border px-3 py-2 text-xs transition-colors ${
                        checked
                          ? 'border-accent bg-accent-tint font-medium text-ink'
                          : 'border-hairline bg-soft/60 text-ink-secondary'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleArrayValue('areasOfInterest', area.id)}
                        className="h-4 w-4 accent-[#0A8FA8]"
                      />
                      <span>{area.label}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="accessContact" className="block text-sm font-medium text-ink">
                  Access contact
                </label>
                <input
                  id="accessContact"
                  type="text"
                  placeholder="Who grants read-only access"
                  {...register('accessContact')}
                  className="mt-1.5 w-full rounded-[8px] border border-border-strong bg-white px-3.5 py-2 text-sm text-ink"
                />
              </div>
              <div>
                <label
                  htmlFor="preferredCallTime"
                  className="block text-sm font-medium text-ink"
                >
                  Preferred call window
                </label>
                <input
                  id="preferredCallTime"
                  type="text"
                  placeholder="Timezone + best hours"
                  {...register('preferredCallTime')}
                  className="mt-1.5 w-full rounded-[8px] border border-border-strong bg-white px-3.5 py-2 text-sm text-ink"
                />
              </div>
            </div>

            <div>
              <label htmlFor="notes" className="block text-sm font-medium text-ink">
                Notes
              </label>
              <textarea
                id="notes"
                rows={2}
                placeholder="Any context on your stack or bill"
                {...register('notes')}
                className="mt-1.5 w-full rounded-[8px] border border-border-strong bg-white px-3.5 py-2 text-sm text-ink"
              />
            </div>

            <div className="rounded-[8px] border border-hairline bg-soft p-3.5">
              <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-ink-secondary">
                <input
                  type="checkbox"
                  {...register('consent')}
                  className="mt-0.5 h-4 w-4 accent-[#0A8FA8]"
                />
                <span>
                  I agree to the{' '}
                  <Link href="/legal/privacy" className="editorial-link text-ink">
                    Privacy Policy
                  </Link>{' '}
                  and read-only audit scope.
                </span>
              </label>
              {errors.consent && (
                <p className="mt-1 text-xs text-[#991B1B]">{errors.consent.message}</p>
              )}
            </div>

            <div>
              <TurnstileWidget
                onVerify={handleTurnstileVerify}
                onExpire={handleTurnstileExpire}
              />
              {errors.turnstileToken && (
                <p className="mt-1 text-xs text-[#991B1B]">
                  {errors.turnstileToken.message}
                </p>
              )}
            </div>
          </div>
        )}

        {serverError && (
          <div
            role="alert"
            className="rounded-[8px] border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-sm text-[#991B1B]"
          >
            {serverError}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
          {step === 1 ? (
            <button
              type="button"
              onClick={() => setStep(0)}
              className="rounded-[8px] border border-border-strong bg-soft px-4 py-2.5 text-sm font-medium text-ink hover:bg-white"
            >
              Back
            </button>
          ) : (
            <span className="font-mono text-xs text-ink-muted">
              Read-only access. NDA before any work.
            </span>
          )}

          {step === 0 ? (
            <button
              type="button"
              onClick={handleNext}
              className="rounded-[8px] bg-accent px-5 py-2.5 text-sm font-medium text-white hover:bg-accent-hover"
            >
              Continue
            </button>
          ) : (
            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-[8px] bg-accent px-5 py-2.5 text-sm font-medium text-white hover:bg-accent-hover disabled:opacity-60"
            >
              {isSubmitting ? 'Submitting…' : 'Request an audit'}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
