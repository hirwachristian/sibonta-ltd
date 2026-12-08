import {
  COMPANY_INBOX,
  EMAIL_RE,
  SEND_CONFIRMATIONS,
  answersSections,
  answersText,
  button,
  emailLayout,
  escapeHtml,
  json,
  keyFacts,
  paragraph,
  sendEmail,
} from './_lib/brevo.js';
import { HUMAN_CHECK_ERROR, checkHuman } from './_lib/humanCheck.js';

const FORM = 'it-request';

/** Adds the bot-check result (pass / fail reason, never a secret) to the response, for diagnosis. */
const withCheck = (res: Response, note: string) => {
  res.headers.set('X-Human-Check', note);
  return res;
};

const str = (v: unknown, max: number) => (typeof v === 'string' ? v.trim().slice(0, max) : '');

/** Services a customer can request (must match src/data/itServices.ts). */
const ALLOWED = new Set([
  'Website Development',
  'Mobile Apps',
  'Web Hosting',
  'Email Setup',
  'Software Development',
  'IT Support',
]);

const COPY = {
  en: {
    subject: (ref: string) => `We received your IT request (${ref})`,
    preheader: (ref: string) => `Our IT team will contact you shortly. Reference ${ref}.`,
    eyebrow: 'IT request received',
    title: (n: string) => `Thank you, ${n}`,
    intro: 'Your request for IT Solutions has been received by SIBONTA Finance Ltd.',
    body: 'Our team will contact you shortly to understand your needs, then send you a clear quote.',
    reference: 'Reference',
    services: 'Services requested',
    received: 'Received',
    kigali: 'Kigali time',
    callUs: 'Call us: +250 781 469 429',
    footnote: 'You are receiving this email because you sent an IT Solutions request on the SIBONTA Finance Ltd website.',
    text: (name: string, ref: string, services: string) =>
      `Dear ${name},\n\nThank you. Your IT Solutions request has been received by SIBONTA Finance Ltd.\nReference: ${ref}\nServices: ${services}\n\nOur team will contact you shortly.\n\nQuestions? Call +250 781 469 429.\n\nSIBONTA Finance Ltd`,
  },
  rw: {
    subject: (ref: string) => `Twakiriye ubusabe bwawe bwa serivisi z’ikoranabuhanga (${ref})`,
    preheader: (ref: string) => `Itsinda ryacu rizakuvugisha vuba. Nimero y’ubusabe: ${ref}.`,
    eyebrow: 'Ubusabe bwakiriwe',
    title: (n: string) => `Murakoze, ${n}`,
    intro: 'Ubusabe bwawe bwa serivisi z’ikoranabuhanga bwakiriwe na SIBONTA Finance Ltd.',
    body: 'Itsinda ryacu rizakuvugisha vuba kugira ngo rimenye ibyo ukeneye, hanyuma rikoherereze igiciro gisobanutse.',
    reference: 'Nimero y’ubusabe',
    services: 'Serivisi wasabye',
    received: 'Bwakiriwe',
    kigali: 'isaha y’i Kigali',
    callUs: 'Duhamagare: +250 781 469 429',
    footnote: 'Wakiriye iyi imeri kubera ko wasabye serivisi z’ikoranabuhanga ku rubuga rwa SIBONTA Finance Ltd.',
    text: (name: string, ref: string, services: string) =>
      `${name},\n\nMurakoze. Ubusabe bwanyu bwa serivisi z’ikoranabuhanga bwakiriwe na SIBONTA Finance Ltd.\nNimero y’ubusabe: ${ref}\nSerivisi: ${services}\n\nItsinda ryacu rizabavugisha vuba.\n\nMufite ikibazo? Hamagara +250 781 469 429.\n\nSIBONTA Finance Ltd`,
  },
} as const;

const RW_SERVICE_NAMES: Record<string, string> = {
  'Website Development': 'Gukora Imbuga za Interineti',
  'Mobile Apps': 'Porogaramu za Telefone',
  'Web Hosting': 'Kubika Imbuga kuri Interineti',
  'Email Setup': 'Gushyiraho Imeri z’Ubucuruzi',
  'Software Development': 'Gukora Porogaramu za Mudasobwa',
  'IT Support': 'Ubufasha mu Ikoranabuhanga',
};

/** Receives an IT Solutions request and emails it to the company inbox via Brevo. */
export async function POST(request: Request): Promise<Response> {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json(400, { ok: false, error: 'Invalid request.' });
  }

  if (str(body.website, 200)) return json(200, { ok: true }); // spam bot trap

  // Bots: a form sent within seconds, or without a valid Cloudflare pass, sends no email at all.
  const human = await checkHuman(body, request);
  const checkNote = human.note ?? human.ok;
  if (!human.ok) {
    console.warn(`%s: blocked automated submission (%s)`, FORM, human.reason);
    if (human.reason === 'too-fast') return json(200, { ok: true });
    return withCheck(json(403, { ok: false, error: HUMAN_CHECK_ERROR }), String(human.note ?? human.reason));
  }

  // Test mode (?test=1): nothing goes to the company inbox; both emails go to the address typed.
  const isTest = body.test === true;
  const reference = str(body.reference, 40);
  const fullName = str(body.fullName, 120);
  const business = str(body.business, 160);
  const email = str(body.email, 200);
  const phone = str(body.phone, 30);
  const businessType = str(body.businessType, 80);
  const timeline = str(body.timeline, 80);
  const budget = str(body.budget, 80);
  const details = str(body.details, 3000);
  const services = Array.isArray(body.services)
    ? [...new Set(body.services.filter((s): s is string => typeof s === 'string' && ALLOWED.has(s)))]
    : [];

  if (!reference || fullName.length < 2 || !EMAIL_RE.test(email) || phone.replace(/\D/g, '').length < 9 || !services.length) {
    return json(400, { ok: false, error: 'Please complete all required fields.' });
  }

  const lang = body.lang === 'rw' ? 'rw' : 'en';
  const received = new Date().toLocaleString('en-GB', { timeZone: 'Africa/Kigali', dateStyle: 'medium', timeStyle: 'short' });
  const serviceList = services.join(', ');
  const answers = {
    'Contact: Full name': fullName,
    'Contact: Business / organisation': business || 'Not provided',
    'Contact: Phone': phone,
    'Contact: Email': email,
    'Request: Services': services.join('\n'),
    'Request: Type of customer': businessType || 'Not provided',
    'Request: Timeline': timeline || 'Not provided',
    'Request: Budget': budget || 'Not provided',
    'Request: Project details': details || 'Not provided',
    'Request: Language used': lang === 'rw' ? 'Kinyarwanda' : 'English',
  };

  try {
    await sendEmail({
      to: [isTest ? { email, name: fullName } : { email: COMPANY_INBOX, name: 'SIBONTA Finance Ltd' }],
      replyTo: { email, name: fullName },
      subject: `${isTest ? '[TEST] ' : ''}New IT request ${reference}: ${fullName}${business ? ` (${business})` : ''}, ${serviceList}`,
      tags: ['it-request'],
      html: emailLayout({
        preheader: `${fullName} requested ${serviceList}.`,
        eyebrow: 'New IT Solutions request',
        title: `${reference} · ${fullName}`,
        intro: `Received ${escapeHtml(received)} (Kigali time). Reply to this email to contact the customer directly.`,
        body:
          keyFacts([
            ['Services', serviceList],
            ['Business', business],
            ['Timeline', timeline],
            ['Budget', budget],
            ['Phone', phone],
            ['Email', email],
          ]) +
          button(`Call ${fullName.split(' ')[0]}`, `tel:${phone.replace(/[^\d+]/g, '')}`) +
          answersSections(answers),
        footnote: 'Confidential: this email contains personal information.',
      }),
      text: `New IT Solutions request ${reference}\nReceived: ${received} (Kigali time)\n\n${answersText(answers)}`,
    });
  } catch (err) {
    console.error('it-request: company email failed', err);
    return json(502, { ok: false, error: 'We could not send your request. Please try again.' });
  }

  if (SEND_CONFIRMATIONS) {
    const c = COPY[lang];
    const shown = lang === 'rw' ? services.map((s) => RW_SERVICE_NAMES[s] ?? s).join(', ') : serviceList;
    try {
      await sendEmail({
        to: [{ email, name: fullName }],
        replyTo: { email: COMPANY_INBOX, name: 'SIBONTA Finance Ltd' },
        subject: `${isTest ? '[TEST] ' : ''}${c.subject(reference)}`,
        tags: ['it-request-confirmation'],
        html: emailLayout({
          preheader: c.preheader(reference),
          eyebrow: c.eyebrow,
          title: c.title(fullName.split(' ')[0]),
          intro: c.intro,
          body:
            paragraph(c.body) +
            keyFacts([
              [c.reference, reference],
              [c.services, shown],
              [c.received, `${received} (${c.kigali})`],
            ]) +
            button(c.callUs, 'tel:+250781469429'),
          footnote: c.footnote,
        }),
        text: c.text(fullName, reference, shown),
      });
    } catch (err) {
      console.error('it-request: confirmation email failed', err);
    }
  }

  return withCheck(json(200, { ok: true }), String(checkNote));
}
