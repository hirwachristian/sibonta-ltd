/**
 * Stops automated (bot) submissions before any email is sent. Three layers:
 *
 * 1. Hidden "website" field (checked in each form handler): bots fill it, people never see it.
 * 2. Speed check: the browser reports how long the form was open. Nobody completes a form in a
 *    couple of seconds; scripts do.
 * 3. Cloudflare Turnstile: the browser gets a one-time pass from Cloudflare, and we confirm it
 *    with Cloudflare here using TURNSTILE_SECRET_KEY (set in Vercel, never in the code).
 *    If TURNSTILE_SECRET_KEY is not set, this layer is skipped (the other two still apply).
 */

/** Fewer milliseconds than this between opening the form and submitting it = a script. */
export const MIN_FILL_MS = 3000;

const SITEVERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';

export type HumanCheck =
  | { ok: true; note?: string }
  | { ok: false; reason: 'too-fast' | 'no-token' | 'failed' | 'unavailable'; note?: string };

/**
 * MONITOR MODE: while true, a failed Cloudflare check is logged and reported (X-Human-Check header)
 * but the form is still accepted, so real customers are never blocked while we confirm the setup.
 * Set to false to block submissions that fail the Cloudflare check.
 */
export const CLOUDFLARE_MONITOR_ONLY = true;

export async function checkHuman(body: Record<string, unknown>, request: Request): Promise<HumanCheck> {
  const elapsed = Number(body.elapsedMs);
  if (Number.isFinite(elapsed) && elapsed >= 0 && elapsed < MIN_FILL_MS) return { ok: false, reason: 'too-fast' };

  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return { ok: true, note: 'cloudflare-off' }; // Turnstile not switched on yet

  const token = typeof body.turnstileToken === 'string' ? body.turnstileToken.slice(0, 2048) : '';
  if (!token) return monitor({ ok: false, reason: 'no-token', note: 'no-token' });

  const form = new URLSearchParams({ secret, response: token });
  const ip = request.headers.get('x-real-ip') || request.headers.get('x-forwarded-for')?.split(',')[0]?.trim();
  if (ip) form.set('remoteip', ip);

  try {
    const res = await fetch(SITEVERIFY_URL, { method: 'POST', body: form, signal: AbortSignal.timeout(8000) });
    const result = (await res.json()) as { success?: boolean; 'error-codes'?: string[] };
    if (result.success) return { ok: true, note: 'cloudflare-pass' };
    const codes = (result['error-codes'] ?? []).join(',') || 'unknown';
    console.warn('human check: Turnstile rejected the token', codes);
    return monitor({ ok: false, reason: 'failed', note: `cloudflare-failed:${codes}` });
  } catch (err) {
    console.error('human check: could not reach Cloudflare', err);
    return monitor({ ok: false, reason: 'unavailable', note: 'cloudflare-unreachable' });
  }
}

/** In monitor mode, a failed Cloudflare check is let through (but still reported). */
function monitor(result: HumanCheck & { ok: false }): HumanCheck {
  return CLOUDFLARE_MONITOR_ONLY ? { ok: true, note: `${result.note} (monitor mode: allowed)` } : result;
}

/** Message shown to the visitor when the check fails (the website translates it). */
export const HUMAN_CHECK_ERROR =
  'We could not confirm that this was sent by a person. Please wait a moment and try again, or contact us by phone or WhatsApp.';
