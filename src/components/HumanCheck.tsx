import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { TURNSTILE_SITE_KEY } from '../config/security';

/**
 * Cloudflare Turnstile: an invisible check that the visitor is a person, not a script.
 * Usually nothing is shown; rarely, a small "Verify you are human" box appears.
 * Renders nothing when TURNSTILE_SITE_KEY is empty.
 */

interface TurnstileApi {
  render: (el: HTMLElement, options: Record<string, unknown>) => string;
  reset: (id: string) => void;
  remove: (id: string) => void;
}
declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const SCRIPT_URL = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
let scriptPromise: Promise<TurnstileApi> | null = null;

function loadTurnstile(): Promise<TurnstileApi> {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  scriptPromise ??= new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = SCRIPT_URL;
    s.async = true;
    s.defer = true;
    s.onload = () => (window.turnstile ? resolve(window.turnstile) : reject(new Error('Turnstile missing')));
    s.onerror = () => {
      scriptPromise = null;
      reject(new Error('Turnstile failed to load'));
    };
    document.head.appendChild(s);
  });
  return scriptPromise;
}

export const HUMAN_CHECK_ENABLED = TURNSTILE_SITE_KEY !== '';

export interface HumanCheckHandle {
  /** Pass codes work once; call after every submit attempt to get a fresh one. */
  reset: () => void;
  /** The current pass code, waiting up to `ms` for Cloudflare to finish. '' if there is none. */
  waitForToken: (ms?: number) => Promise<string>;
}

interface Props {
  /** Receives the pass code, or '' when it expires or fails. */
  onToken?: (token: string) => void;
  action: 'loan-application' | 'enquiry' | 'it-request';
  className?: string;
}

export const HumanCheck = forwardRef<HumanCheckHandle, Props>(function HumanCheck({ onToken, action, className }, ref) {
  const boxRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const tokenRef = useRef('');
  const onTokenRef = useRef((token: string) => {
    tokenRef.current = token;
    onToken?.(token);
  });
  onTokenRef.current = (token: string) => {
    tokenRef.current = token;
    onToken?.(token);
  };

  useImperativeHandle(ref, () => ({
    reset: () => {
      onTokenRef.current('');
      if (widgetId.current && window.turnstile) window.turnstile.reset(widgetId.current);
    },
    waitForToken: async (ms = 6000) => {
      if (!HUMAN_CHECK_ENABLED) return '';
      for (let waited = 0; !tokenRef.current && waited < ms; waited += 200) {
        await new Promise((r) => setTimeout(r, 200));
      }
      return tokenRef.current;
    },
  }));

  useEffect(() => {
    if (!HUMAN_CHECK_ENABLED || !boxRef.current) return;
    let cancelled = false;
    loadTurnstile()
      .then((ts) => {
        if (cancelled || !boxRef.current) return;
        widgetId.current = ts.render(boxRef.current, {
          sitekey: TURNSTILE_SITE_KEY,
          action,
          appearance: 'interaction-only', // invisible unless Cloudflare needs one tap
          theme: 'light',
          size: 'flexible',
          'refresh-expired': 'auto',
          callback: (token: string) => onTokenRef.current(token),
          'expired-callback': () => onTokenRef.current(''),
          'error-callback': () => onTokenRef.current(''),
        });
      })
      .catch(() => onTokenRef.current(''));
    return () => {
      cancelled = true;
      if (widgetId.current && window.turnstile) window.turnstile.remove(widgetId.current);
      widgetId.current = null;
    };
  }, [action]);

  if (!HUMAN_CHECK_ENABLED) return null;
  return <div ref={boxRef} className={className} />;
});
