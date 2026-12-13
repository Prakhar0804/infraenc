'use client';

import { useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { TurnstileWidget } from './TurnstileWidget';

export function ContactForm() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleTurnstileVerify = useCallback((token: string) => {
    setTurnstileToken(token);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!email.includes('@')) {
      setError('Please enter a valid work email.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Please add a short message (at least 10 characters).');
      return;
    }
    if (!consent) {
      setError('Please agree to the privacy notice.');
      return;
    }
    if (!turnstileToken) {
      setError('Please complete verification.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          company: company.trim(),
          message: message.trim(),
          consent: true,
          turnstileToken,
          honeypot,
        }),
      });
      const json = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(json.error || 'Could not send message.');
        return;
      }
      router.push('/thank-you');
    } catch {
      setError('Network error while sending message.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-[22px] border border-light-border bg-white p-6 shadow-lg sm:p-8"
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

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-semibold text-dark">
            Your name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Aarav Mehta"
            className="mt-1.5 w-full rounded-[12px] border border-light-border bg-tinted/40 px-3.5 py-2.5 text-sm text-dark focus:border-cyan focus:bg-white focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="block text-xs font-semibold text-dark">
            Work email *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className="mt-1.5 w-full rounded-[12px] border border-light-border bg-tinted/40 px-3.5 py-2.5 text-sm text-dark focus:border-cyan focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-company" className="block text-xs font-semibold text-dark">
          Company (optional)
        </label>
        <input
          id="contact-company"
          type="text"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          placeholder="Acme Cloud Pvt Ltd"
          className="mt-1.5 w-full rounded-[12px] border border-light-border bg-tinted/40 px-3.5 py-2.5 text-sm text-dark focus:border-cyan focus:bg-white focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-xs font-semibold text-dark">
          How can we help? *
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share your cloud provider, team size, or preferred slot for a 15-minute intro call."
          className="mt-1.5 w-full rounded-[12px] border border-light-border bg-tinted/40 px-3.5 py-2.5 text-sm text-dark focus:border-cyan focus:bg-white focus:outline-none"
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
          <Link href="/legal/privacy" className="font-medium text-cyan-ink underline">
            Privacy Policy
          </Link>
          . Read-only access & NDA before work.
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

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-[12px] bg-cyan px-6 py-3.5 text-sm font-semibold text-dark transition-colors hover:bg-cyan-hover disabled:opacity-60"
      >
        {submitting ? 'Sending…' : 'Send message'}
      </button>
    </form>
  );
}

