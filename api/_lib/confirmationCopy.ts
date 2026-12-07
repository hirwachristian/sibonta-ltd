/**
 * Wording of the "we received your loan application" email sent to the applicant,
 * in English and Kinyarwanda. The applicant gets it in the language they used on the website.
 * (The email to the SIBONTA team is always in English.)
 *
 * Kinyarwanda is a DRAFT, to be checked together with src/i18n/rw.ts.
 */

export type EmailLang = 'en' | 'rw';

interface ConfirmationCopy {
  subject: (ref: string) => string;
  preheader: (ref: string) => string;
  eyebrow: string;
  title: (firstName: string) => string;
  intro: string;
  reference: string;
  product: string;
  amount: string;
  received: string;
  kigaliTime: string;
  nextTitle: string;
  next: [string, string, string];
  quote: (refHtml: string) => string;
  callUs: string;
  footnote: string;
  text: (name: string, ref: string) => string;
}

export const CONFIRMATION: Record<EmailLang, ConfirmationCopy> = {
  en: {
    subject: (ref) => `We received your loan application (${ref})`,
    preheader: (ref) => `Your application reference is ${ref}. A loan officer will contact you soon.`,
    eyebrow: 'Application received',
    title: (n) => `Thank you, ${n}`,
    intro: 'Your loan application has been received by SIBONTA Finance Ltd.',
    reference: 'Reference',
    product: 'Loan product',
    amount: 'Amount requested',
    received: 'Received',
    kigaliTime: 'Kigali time',
    nextTitle: 'What happens next',
    next: [
      'A loan officer reviews your application.',
      'We contact you to discuss it and collect your supporting documents.',
      'You receive a clear decision and, if approved, your loan offer and Key Facts Statement.',
    ],
    quote: (ref) => `Please quote your reference ${ref} whenever you contact us.`,
    callUs: 'Call us: +250 781 469 429',
    footnote:
      'You are receiving this email because you applied on the SIBONTA Finance Ltd website. Submitting an application does not guarantee approval. All credit is subject to affordability assessment and applicable lending requirements.',
    text: (name, ref) =>
      `Dear ${name},\n\nThank you. Your loan application has been received by SIBONTA Finance Ltd.\nReference: ${ref}\n\nA loan officer will contact you to discuss next steps and collect your supporting documents.\n\nQuestions? Call +250 781 469 429 or email sibontaf@gmail.com.\n\nSIBONTA Finance Ltd`,
  },
  rw: {
    subject: (ref) => `Twakiriye ubusabe bwawe bw’inguzanyo (${ref})`,
    preheader: (ref) => `Nimero y’ubusabe bwawe ni ${ref}. Umukozi ushinzwe inguzanyo azakuvugisha vuba.`,
    eyebrow: 'Ubusabe bwakiriwe',
    title: (n) => `Murakoze, ${n}`,
    intro: 'Ubusabe bwawe bw’inguzanyo bwakiriwe na SIBONTA Finance Ltd.',
    reference: 'Nimero y’ubusabe',
    product: 'Ubwoko bw’inguzanyo',
    amount: 'Amafaranga asabwa',
    received: 'Bwakiriwe',
    kigaliTime: 'isaha y’i Kigali',
    nextTitle: 'Ibikurikiraho',
    next: [
      'Umukozi ushinzwe inguzanyo asuzuma ubusabe bwawe.',
      'Turakuvugisha kugira ngo tuganire kuri bwo kandi twakire ibyangombwa byawe.',
      'Uhabwa igisubizo gisobanutse kandi, niba bwemewe, ugahabwa icyifuzo cy’inguzanyo n’Inyandiko y’Ingingo z’Ingenzi.',
    ],
    quote: (ref) => `Igihe cyose utuvugishije, tubwire nimero y’ubusabe bwawe ${ref}.`,
    callUs: 'Duhamagare: +250 781 469 429',
    footnote:
      'Wakiriye iyi imeri kubera ko wasabye inguzanyo ku rubuga rwa SIBONTA Finance Ltd. Kohereza ubusabe ntibivuze ko bwemewe. Inguzanyo zose zitangwa hashingiwe ku isuzuma ry’ubushobozi bwo kwishyura n’ibisabwa mu gutanga inguzanyo.',
    text: (name, ref) =>
      `${name},\n\nMurakoze. Ubusabe bwanyu bw’inguzanyo bwakiriwe na SIBONTA Finance Ltd.\nNimero y’ubusabe: ${ref}\n\nUmukozi ushinzwe inguzanyo azabavugisha kugira ngo muganire ku bikurikiraho kandi akire ibyangombwa byanyu.\n\nMufite ikibazo? Hamagara +250 781 469 429 cyangwa mwandikire kuri sibontaf@gmail.com.\n\nSIBONTA Finance Ltd`,
  },
};

/** Loan product names and quick-loan purposes, as they appear in the applicant's email. */
const RW_PRODUCTS: Record<string, string> = {
  'SME Working Capital Loan': 'Inguzanyo y’Igishoro ku Bigo Bito n’Ibiciriritse',
  'Emergency Business Recovery Loan': 'Inguzanyo yo Kuzahura Ubucuruzi mu Bihe Bidasanzwe',
  'Individual Entrepreneur Loan': 'Inguzanyo ya Rwiyemezamirimo ku Giti Cye',
  'Individual Salary Advance': 'Avansi ku Mushahara',
  Other: 'Ibindi',
  Business: 'Ubucuruzi',
  Emergency: 'Ikibazo cyihutirwa',
  Education: 'Amashuri',
  Personal: 'Ibyanjye bwite',
};

/** "Quick loan (Business)" -> "Inguzanyo yihuse (Ubucuruzi)"; full-form products by name. */
export function productIn(lang: EmailLang, isQuick: boolean, product: string, purpose: string): string {
  if (lang === 'en') return product;
  if (isQuick) return `Inguzanyo yihuse${purpose ? ` (${RW_PRODUCTS[purpose] ?? purpose})` : ''}`;
  return RW_PRODUCTS[product] ?? product;
}
