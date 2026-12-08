'use client';

import { useEffect, useRef, useState } from 'react';

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          theme?: 'light' | 'dark' | 'auto';
          callback: (token: string) => void;
          'expired-callback'?: () => void;
          'error-callback'?: () => void;
        }
      ) => string;
      reset: (widgetId?: string) => void;
      remove: (widgetId?: string) => void;
    };
  }
}

interface TurnstileWidgetProps {
  onVerify: (token: string) => void;
  onExpire?: () => void;
}

const TEST_SITE_KEY = '1x00000000000000000000AA';

export function TurnstileWidget({ onVerify, onExpire }: TurnstileWidgetProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);
  const [scriptFailed, setScriptFailed] = useState(false);

  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || TEST_SITE_KEY;
  const isTestKey = siteKey === TEST_SITE_KEY;

  useEffect(() => {
    let mounted = true;

    const renderWidget = () => {
      if (!mounted || !containerRef.current || !window.turnstile) return;
      if (widgetIdRef.current) return;

      widgetIdRef.current = window.turnstile.render(containerRef.current, {
        sitekey: siteKey,
        theme: 'light',
        callback: (token) => onVerify(token),
        'expired-callback': () => onExpire?.(),
        'error-callback': () => {
          if (isTestKey) setScriptFailed(true);
        },
      });
    };

    if (window.turnstile) {
      renderWidget();
    } else {
      const existing = document.querySelector<HTMLScriptElement>(
        'script[data-turnstile-script="true"]'
      );
      if (!existing) {
        const script = document.createElement('script');
        script.src =
          'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
        script.async = true;
        script.defer = true;
        script.dataset.turnstileScript = 'true';
        script.onload = renderWidget;
        script.onerror = () => {
          if (mounted) setScriptFailed(true);
        };
        document.head.appendChild(script);
      } else {
        existing.addEventListener('load', renderWidget);
      }
    }

    return () => {
      mounted = false;
      if (widgetIdRef.current && window.turnstile) {
        window.turnstile.remove(widgetIdRef.current);
        widgetIdRef.current = null;
      }
    };
  }, [siteKey, isTestKey, onVerify, onExpire]);

  if (scriptFailed && isTestKey) {
    return (
      <div className="rounded-[4px] border border-hairline bg-subtle px-4 py-3 text-xs text-ink-secondary">
        <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-ink-muted">
          Turnstile test mode (offline fallback)
        </p>
        <button
          type="button"
          onClick={() => onVerify('XXXX.DUMMY.TOKEN.XXXX')}
          className="mt-2 rounded-[4px] border border-border-strong bg-elevated px-3 py-1.5 font-mono text-xs text-ink hover:border-accent"
        >
          Confirm human check (test key)
        </button>
      </div>
    );
  }

  return (
    <div>
      <div ref={containerRef} className="min-h-[65px]" />
      {scriptFailed && (
        <p className="mt-1 text-xs text-[#8C1D18]">
          Verification widget could not load. Please disable ad blockers or reload the page.
        </p>
      )}
    </div>
  );
}

