'use client';

import { useState, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  contactSchema,
  type ContactFormValues,
  type ContactInput,
} from '@/lib/validation';
import { TurnstileWidget } from './TurnstileWidget';

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues, unknown, ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      company: '',
      message: '',
      turnstileToken: '',
      honeypot: '',
    },
  });

  const handleVerify = useCallback(
    (token: string) => setValue('turnstileToken', token, { shouldValidate: true }),
    [setValue]
  );

  const handleExpire = useCallback(
    () => setValue('turnstileToken', '', { shouldValidate: true }),
    [setValue]
  );

  const onSubmit = async (values: ContactInput) => {
    setServerError(null);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setServerError(data.error || 'Unable to send your message right now.');
        return;
      }
      setSubmitted(true);
      reset();
    } catch {
      setServerError('Network error while sending message.');
    }
  };

  if (submitted) {
    return (
      <div className="rounded-[6px] border border-accent-border bg-accent-tint p-6">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-accent">
          Message received
        </p>
        <h3 className="mt-2 font-serif text-xl font-medium text-ink">
          Thank you for reaching out
        </h3>
        <p className="mt-2 text-sm text-ink-secondary">
          One of our founders will reply within 1 business day.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-4 rounded-[5px] border border-border-strong bg-paper px-4 py-2 text-xs font-medium text-ink"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-4 rounded-[6px] border border-border-strong bg-elevated p-6"
    >
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-honeypot">Leave blank</label>
        <input id="contact-honeypot" type="text" tabIndex={-1} {...register('honeypot')} />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-sm font-medium text-ink">
            Name <span className="text-[#8C1D18]">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            {...register('name')}
            className="mt-1.5 w-full rounded-[4px] border border-border-strong bg-paper px-3.5 py-2 text-sm text-ink"
          />
          {errors.name && (
            <p className="mt-1 text-xs text-[#8C1D18]">{errors.name.message}</p>
          )}
        </div>
        <div>
          <label htmlFor="contact-email" className="block text-sm font-medium text-ink">
            Work email <span className="text-[#8C1D18]">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            {...register('email')}
            className="mt-1.5 w-full rounded-[4px] border border-border-strong bg-paper px-3.5 py-2 text-sm text-ink"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-[#8C1D18]">{errors.email.message}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="contact-company" className="block text-sm font-medium text-ink">
          Company (optional)
        </label>
        <input
          id="contact-company"
          type="text"
          {...register('company')}
          className="mt-1.5 w-full rounded-[4px] border border-border-strong bg-paper px-3.5 py-2 text-sm text-ink"
        />
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-ink">
          Message <span className="text-[#8C1D18]">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={4}
          {...register('message')}
          className="mt-1.5 w-full rounded-[4px] border border-border-strong bg-paper px-3.5 py-2 text-sm text-ink"
        />
        {errors.message && (
          <p className="mt-1 text-xs text-[#8C1D18]">{errors.message.message}</p>
        )}
      </div>

      <div>
        <TurnstileWidget onVerify={handleVerify} onExpire={handleExpire} />
        {errors.turnstileToken && (
          <p className="mt-1 text-xs text-[#8C1D18]">
            {errors.turnstileToken.message}
          </p>
        )}
      </div>

      {serverError && (
        <p role="alert" className="text-xs text-[#8C1D18]">
          {serverError}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="rounded-[5px] bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover disabled:opacity-60"
      >
        {isSubmitting ? 'Sending…' : 'Send message'}
      </button>
    </form>
  );
}
