/**
 * Cloudflare Turnstile "Site Key" (public, safe to keep in the code).
 * Get it from dash.cloudflare.com → Turnstile → your widget.
 * Leave empty to switch the Cloudflare check off.
 *
 * The matching SECRET key must be set in Vercel as TURNSTILE_SECRET_KEY, never here.
 * Add both at the same time: the server only demands the check when its secret is set.
 */
export const TURNSTILE_SITE_KEY: string = '0x4AAAAAAGkZSHGuB8pkuMb8';
