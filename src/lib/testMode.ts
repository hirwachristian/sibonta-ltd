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
