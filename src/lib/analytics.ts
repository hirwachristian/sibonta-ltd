import { track } from '@vercel/analytics';

/**
 * Visitor statistics (Vercel Web Analytics). Cookie-free and anonymous.
 *
 * Only the event name and a few plain labels are sent (form type, language, where a button sits).
 * Never send names, phone numbers, ID numbers, amounts or any answers from the forms.
 *
 * Events appear in Vercel → Project → Analytics → Events.
 */
export type SiteEvent =
  | 'Loan form opened'
  | 'Loan application started'
  | 'Loan application submitted'
  | 'Loan application failed'
  | 'Repayment simulator opened'
  | 'Enquiry sent'
  | 'IT request sent'
  | 'IT portal opened'
  | 'Language changed'
  | 'WhatsApp clicked';

export function trackEvent(name: SiteEvent, props?: Record<string, string>) {
  try {
    track(name, props);
  } catch {
    /* statistics must never break the website */
  }
}
