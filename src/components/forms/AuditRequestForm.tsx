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
  '1. Company & cloud footprint',
  '2. Audit focus areas',
  '3. Contact & scheduling',
] as const;

export function AuditRequestForm() {
  const router = useRouter();
  const [step, setStep] = useState<0 | 1 | 2>(0);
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
      website: '',
      cloudProviders: [],
      monthlySpendRange: '',
      teamSize: '',
      areasOfInterest: ['cost', 'backups', 'monitoring', 'reliability'],
      contactName: '',
      contactEmail: '',
      accessContact: '',
      preferredCallTime: '',
      notes: '',
      consent: undefined as unknown as true,
      turnstileToken: '',
      honeypot: '',
    },
  });

  const selectedProviders = watch('cloudProviders');
  const selectedAreas = watch('areasOfInterest');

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
    if (step === 0) {
      const ok = await trigger([
        'company',
        'website',
        'cloudProviders',
        'monthlySpendRange',
        'teamSize',
      ]);
      if (ok) setStep(1);
    } else if (step === 1) {
      const ok = await trigger(['areasOfInterest']);
      if (ok) setStep(2);
    }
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
    <div className="rounded-[6px] border border-border-strong bg-elevated p-6 sm:p-8">
      {/* Step indicator */}
      <div
        aria-label="Form progress"
        className="mb-8 grid grid-cols-1 gap-2 border-b border-hairline pb-5 sm:grid-cols-3"
      >
        {STEP_TITLES.map((label, index) => {
          const active = index === step;
          const completed = index < step;
          return (
            <button
              key={label}
              type="button"
              onClick={() => {
                if (index < step) setStep(index as 0 | 1 | 2);
              }}
              disabled={index > step}
              className={`rounded-[4px] border px-3 py-2 text-left font-mono text-xs transition-colors ${
                active
                  ? 'border-accent bg-accent-tint font-medium text-accent'
                  : completed
                    ? 'border-hairline bg-paper text-ink hover:border-border-strong'
                    : 'border-transparent bg-subtle/50 text-ink-muted'
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-6">
        {/* Honeypot anti-spam field */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="honeypot">Leave this field blank</label>
          <input
            id="honeypot"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register('honeypot')}
          />
        </div>

        {/* STEP 1 */}
        {step === 0 && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="company"
                  className="block text-sm font-medium text-ink"
                >
                  Company name <span className="text-[#8C1D18]">*</span>
                </label>
                <input
                  id="company"
                  type="text"
                  placeholder="Acme Software Pvt. Ltd."
                  {...register('company')}
                  className="mt-1.5 w-full rounded-[4px] border border-border-strong bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted"
                />
                {errors.company && (
                  <p className="mt-1 text-xs text-[#8C1D18]">
                    {errors.company.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="website"
                  className="block text-sm font-medium text-ink"
                >
                  Company website <span className="text-[#8C1D18]">*</span>
                </label>
                <input
                  id="website"
                  type="text"
                  placeholder="https://acme.example"
                  {...register('website')}
                  className="mt-1.5 w-full rounded-[4px] border border-border-strong bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted"
                />
                {errors.website && (
                  <p className="mt-1 text-xs text-[#8C1D18]">
                    {errors.website.message}
                  </p>
                )}
              </div>
            </div>

            <fieldset>
              <legend className="text-sm font-medium text-ink">
                Cloud provider(s) <span className="text-[#8C1D18]">*</span>
              </legend>
              <div className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {CLOUD_PROVIDERS.map((provider) => {
                  const checked = selectedProviders.includes(provider);
                  return (
                    <label
                      key={provider}
                      className={`flex cursor-pointer items-center gap-2.5 rounded-[4px] border px-3 py-2.5 text-sm transition-colors ${
                        checked
                          ? 'border-accent bg-accent-tint font-medium text-ink'
                          : 'border-hairline bg-paper text-ink-secondary hover:border-border-strong'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() =>
                          toggleArrayValue('cloudProviders', provider)
                        }
                        className="h-4 w-4 accent-[#0E7C66]"
                      />
                      <span>{provider}</span>
                    </label>
                  );
                })}
              </div>
              {errors.cloudProviders && (
                <p className="mt-1.5 text-xs text-[#8C1D18]">
                  {errors.cloudProviders.message}
                </p>
              )}
            </fieldset>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="monthlySpendRange"
                  className="block text-sm font-medium text-ink"
                >
                  Approximate monthly cloud bill{' '}
                  <span className="text-[#8C1D18]">*</span>
                </label>
                <select
                  id="monthlySpendRange"
                  {...register('monthlySpendRange')}
                  className="mt-1.5 w-full rounded-[4px] border border-border-strong bg-paper px-3.5 py-2.5 text-sm text-ink"
                >
                  <option value="">Select monthly range</option>
                  {MONTHLY_SPEND_RANGES.map((range) => (
                    <option key={range} value={range}>
                      {range}
                    </option>
                  ))}
                </select>
                {errors.monthlySpendRange && (
                  <p className="mt-1 text-xs text-[#8C1D18]">
                    {errors.monthlySpendRange.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="teamSize"
                  className="block text-sm font-medium text-ink"
                >
                  Company / engineering team size{' '}
                  <span className="text-[#8C1D18]">*</span>
                </label>
                <select
                  id="teamSize"
                  {...register('teamSize')}
                  className="mt-1.5 w-full rounded-[4px] border border-border-strong bg-paper px-3.5 py-2.5 text-sm text-ink"
                >
                  <option value="">Select team size</option>
                  {TEAM_SIZE_RANGES.map((size) => (
                    <option key={size} value={size}>
                      {size}
                    </option>
                  ))}
                </select>
                {errors.teamSize && (
                  <p className="mt-1 text-xs text-[#8C1D18]">
                    {errors.teamSize.message}
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* STEP 2 */}
        {step === 1 && (
          <div className="space-y-6">
            <fieldset>
              <legend className="text-sm font-medium text-ink">
                Which audit areas matter most right now?{' '}
                <span className="text-[#8C1D18]">*</span>
              </legend>
              <p className="mt-1 text-xs text-ink-secondary">
                All four pillars are covered in standard engagements. Select your top priorities.
              </p>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {AUDIT_INTEREST_AREAS.map((area) => {
                  const checked = selectedAreas.includes(area.id);
                  return (
                    <label
                      key={area.id}
                      className={`flex cursor-pointer items-center gap-3 rounded-[4px] border px-4 py-3 text-sm transition-colors ${
                        checked
                          ? 'border-accent bg-accent-tint font-medium text-ink'
                          : 'border-hairline bg-paper text-ink-secondary hover:border-border-strong'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() =>
                          toggleArrayValue('areasOfInterest', area.id)
                        }
                        className="h-4 w-4 accent-[#0E7C66]"
                      />
                      <span>{area.label}</span>
                    </label>
                  );
                })}
              </div>
              {errors.areasOfInterest && (
                <p className="mt-1.5 text-xs text-[#8C1D18]">
                  {errors.areasOfInterest.message}
                </p>
              )}
            </fieldset>

            <div>
              <label
                htmlFor="notes"
                className="block text-sm font-medium text-ink"
              >
                Anything specific prompting this audit? (optional)
              </label>
              <textarea
                id="notes"
                rows={4}
                placeholder="Example: AWS bill rose 40% over two months, or we are unsure whether RDS restores have been tested."
                {...register('notes')}
                className="mt-1.5 w-full rounded-[4px] border border-border-strong bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted"
              />
              {errors.notes && (
                <p className="mt-1 text-xs text-[#8C1D18]">
                  {errors.notes.message}
                </p>
              )}
            </div>
          </div>
        )}

        {/* STEP 3 */}
        {step === 2 && (
          <div className="space-y-5">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contactName"
                  className="block text-sm font-medium text-ink"
                >
                  Your name <span className="text-[#8C1D18]">*</span>
                </label>
                <input
                  id="contactName"
                  type="text"
                  placeholder="Rohan Kulkarni"
                  {...register('contactName')}
                  className="mt-1.5 w-full rounded-[4px] border border-border-strong bg-paper px-3.5 py-2.5 text-sm text-ink"
                />
                {errors.contactName && (
                  <p className="mt-1 text-xs text-[#8C1D18]">
                    {errors.contactName.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contactEmail"
                  className="block text-sm font-medium text-ink"
                >
                  Work email <span className="text-[#8C1D18]">*</span>
                </label>
                <input
                  id="contactEmail"
                  type="email"
                  placeholder="rohan@acme.example"
                  {...register('contactEmail')}
                  className="mt-1.5 w-full rounded-[4px] border border-border-strong bg-paper px-3.5 py-2.5 text-sm text-ink"
                />
                {errors.contactEmail && (
                  <p className="mt-1 text-xs text-[#8C1D18]">
                    {errors.contactEmail.message}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="accessContact"
                  className="block text-sm font-medium text-ink"
                >
                  Who will grant read-only cloud access?{' '}
                  <span className="text-[#8C1D18]">*</span>
                </label>
                <input
                  id="accessContact"
                  type="text"
                  placeholder="Me, or our backend lead (name/role)"
                  {...register('accessContact')}
                  className="mt-1.5 w-full rounded-[4px] border border-border-strong bg-paper px-3.5 py-2.5 text-sm text-ink"
                />
                {errors.accessContact && (
                  <p className="mt-1 text-xs text-[#8C1D18]">
                    {errors.accessContact.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="preferredCallTime"
                  className="block text-sm font-medium text-ink"
                >
                  Preferred call window &amp; timezone{' '}
                  <span className="text-[#8C1D18]">*</span>
                </label>
                <input
                  id="preferredCallTime"
                  type="text"
                  placeholder="Weekdays 3–6 PM IST / Mornings GMT"
                  {...register('preferredCallTime')}
                  className="mt-1.5 w-full rounded-[4px] border border-border-strong bg-paper px-3.5 py-2.5 text-sm text-ink"
                />
                {errors.preferredCallTime && (
                  <p className="mt-1 text-xs text-[#8C1D18]">
                    {errors.preferredCallTime.message}
                  </p>
                )}
              </div>
            </div>

            <div className="rounded-[4px] border border-hairline bg-paper p-4">
              <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-ink-secondary">
                <input
                  type="checkbox"
                  {...register('consent')}
                  className="mt-0.5 h-4 w-4 accent-[#0E7C66]"
                />
                <span>
                  I understand InfraEnc performs read-only cloud infrastructure audits
                  (no penetration testing, compliance certification, or production changes)
                  and agree to the{' '}
                  <Link href="/legal/privacy" className="editorial-link text-ink">
                    Privacy Policy
                  </Link>
                  .
                </span>
              </label>
              {errors.consent && (
                <p className="mt-1.5 text-xs text-[#8C1D18]">
                  {errors.consent.message}
                </p>
              )}
            </div>

            <div>
              <TurnstileWidget
                onVerify={handleTurnstileVerify}
                onExpire={handleTurnstileExpire}
              />
              {errors.turnstileToken && (
                <p className="mt-1 text-xs text-[#8C1D18]">
                  {errors.turnstileToken.message}
                </p>
              )}
            </div>
          </div>
        )}

        {serverError && (
          <div
            role="alert"
            className="rounded-[4px] border border-[#E5B8B5] bg-[#FBEAEA] px-4 py-3 text-sm text-[#8C1D18]"
          >
            {serverError}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-5">
          {step > 0 ? (
            <button
              type="button"
              onClick={() => setStep((s) => (s - 1) as 0 | 1 | 2)}
              className="rounded-[5px] border border-border-strong bg-paper px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-subtle"
            >
              Back
            </button>
          ) : (
            <span className="font-mono text-xs text-ink-muted">
              Fixed-price quote sent within 24 hours
            </span>
          )}

          {step < 2 ? (
            <button
              type="button"
              onClick={handleNext}
              className="rounded-[5px] bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
            >
              Continue
            </button>
          ) : (
            <button
              type="submit"
              disabled={isSubmitting}
              className="rounded-[5px] bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover disabled:opacity-60"
            >
              {isSubmitting ? 'Submitting request…' : 'Submit audit request'}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
