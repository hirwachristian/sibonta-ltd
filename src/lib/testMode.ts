/**
 * Test mode: open the website with ?test=1 to send a form without anything reaching SIBONTA.
 * Both emails then go only to the email address typed in the form, marked [TEST].
 */
export const TEST_MODE = (() => {
  try {
    return new URLSearchParams(window.location.search).get('test') === '1';
  } catch {
    return false;
  }
})();

/**
 * Test mode only: shows the security-check result from the server in a box at the top of the
 * screen, so the owner can see whether their real browser passed the Cloudflare check.
 * Does nothing for normal visitors.
 */
export function showCheckResult(res: Response) {
  if (!TEST_MODE) return;
  const note = res.headers.get('X-Human-Check') ?? 'no result reported';
  const passed = note === 'cloudflare-pass';
  const text = passed
    ? '✅ Security check: PASSED. Cloudflare confirmed this browser is a person.'
    : note.startsWith('no-token')
      ? '⚠️ Security check: NO PASS CODE. Cloudflare did not give this browser a pass code.'
      : `⚠️ Security check result: ${note}`;
  try {
    document.getElementById('test-check-result')?.remove();
    const box = document.createElement('div');
    box.id = 'test-check-result';
    box.setAttribute('role', 'status');
    box.textContent = `${text}  (test mode, tap to close)`;
    box.style.cssText =
      'position:fixed;left:12px;right:12px;top:12px;z-index:9999;padding:14px 16px;border-radius:10px;font:600 14px/1.4 system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.2);cursor:pointer;' +
      (passed ? 'background:#DCFCE7;color:#14532D;border:1px solid #16A34A' : 'background:#FEF3C7;color:#78350F;border:1px solid #D97706');
    box.onclick = () => box.remove();
    document.body.appendChild(box);
  } catch {
    /* ignore */
  }
}
