import { FormEvent, useEffect, useRef, useState } from 'react';
import type { ComponentType, SVGProps } from 'react';
import { CheckCircle2, AlertCircle, Mail, MapPin, Phone } from 'lucide-react';
import { COMPANY_CONTACT, FINANCIAL_SERVICES } from '../data/sibontaData';
import { validatePhone } from '../lib/validators';
import { WhatsAppIcon } from './icons/WhatsAppIcon';
import { useLanguage } from '../i18n/LanguageContext';
import { trackEvent } from '../lib/analytics';
import { HumanCheck, type HumanCheckHandle } from './HumanCheck';
import { TEST_MODE, showCheckResult } from '../lib/testMode';


interface ContactMethod {
  label: string;
  value: string;
  href: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  tile: string;
  external?: boolean;
}

const CONTACT_METHODS: ContactMethod[] = [
  {
    label: 'Visit our office',
    value: 'Diamond House, 2nd Floor, KK 15 Road, Kicukiro, Kigali',
    href: COMPANY_CONTACT.mapsUrl,
    Icon: MapPin,
    tile: 'bg-[#FDF3DC] text-[#7A4E00]',
    external: true,
  },
  {
    label: 'Call us',
    value: COMPANY_CONTACT.phone,
    href: `tel:${COMPANY_CONTACT.phone.replace(/\s/g, '')}`,
    Icon: Phone,
    tile: 'bg-[#C9DFEA]/70 text-[#082E43]',
  },
  {
    label: 'Email us',
    value: COMPANY_CONTACT.email,
    href: `mailto:${COMPANY_CONTACT.email}`,
    Icon: Mail,
    tile: 'bg-[#C9DFEA]/70 text-[#082E43]',
  },
  {
    label: 'Chat on WhatsApp',
    value: COMPANY_CONTACT.phone,
    href: `https://wa.me/${COMPANY_CONTACT.whatsapp}?text=${encodeURIComponent(
      'Hello SIBONTA Finance Ltd, I would like to ask about your services.',
    )}`,
    Icon: WhatsAppIcon,
    tile: 'bg-[#25D366]/15 text-[#128C4B]',
    external: true,
  },
];

interface ConsultationFormProps {
  preselectedService: string;
  preselectedCustomerGroup: string;
  preselectedNotes: string;
}

const CUSTOMER_PROFILES = [
  'SMEs',
  'Individual Entrepreneurs',
  'Women',
  'Young People',
  'Salaried Employee',
];

export function ConsultationForm({
  preselectedService,
  preselectedCustomerGroup,
  preselectedNotes,
}: ConsultationFormProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [customerGroup, setCustomerGroup] = useState(
    preselectedCustomerGroup || 'SMEs',
  );
  const [selectedService, setSelectedService] = useState(
    preselectedService || FINANCIAL_SERVICES[0].title,
  );
  const [notes, setNotes] = useState(preselectedNotes || '');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState('');
  /** Hidden spam-bot trap; real visitors never see or fill it. */
  const honeypotRef = useRef<HTMLInputElement>(null);
  /** Bot protection: when the form appeared, and the Cloudflare pass code. */
  const openedAt = useRef(Date.now());
  const humanRef = useRef<HumanCheckHandle>(null);
  const { t, lang } = useLanguage();

  useEffect(() => {
    if (preselectedService) setSelectedService(preselectedService);
  }, [preselectedService]);

  useEffect(() => {
    if (preselectedCustomerGroup) setCustomerGroup(preselectedCustomerGroup);
  }, [preselectedCustomerGroup]);

  useEffect(() => {
    if (preselectedNotes) setNotes(preselectedNotes);
  }, [preselectedNotes]);

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name or business contact name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const phoneError = phone.trim() ? validatePhone(phone) : 'Please enter your phone number.';
    if (phoneError) {
      nextErrors.phone = phoneError;
    }
    if (!selectedService) {
      nextErrors.selectedService = 'Please select a product or service.';
    }
    return nextErrors;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSendError('');
    setSending(true);
    const referenceCode = `SIB-${Date.now().toString().slice(-6)}`;
    try {
      // Cloudflare pass code (waits a few seconds if the check is still running)
      const turnstileToken = (await humanRef.current?.waitForToken()) ?? '';
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          reference: referenceCode,
          fullName,
          email,
          phone,
          customerGroup,
          service: selectedService,
          notes,
          website: honeypotRef.current?.value ?? '',
          elapsedMs: Date.now() - openedAt.current,
          turnstileToken,
          ...(TEST_MODE && { test: true }),
        }),
      });
      showCheckResult(res);
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !body.ok) throw new Error(body.error || `Request failed (${res.status})`);
      setSubmittedRef(referenceCode);
      trackEvent('Enquiry sent', { language: lang });
    } catch {
      setSendError(
        t("We couldn't send your enquiry. Please check your connection and try again, or call {phone}.", { phone: COMPANY_CONTACT.phone }),
      );
    } finally {
      setSending(false);
      humanRef.current?.reset(); // pass codes work once
    }
  };

  const handleReset = () => {
    openedAt.current = Date.now();
    setSubmittedRef(null);
    setFullName('');
    setEmail('');
    setPhone('');
    setNotes('');
    setErrors({});
  };

  return (
    <section id="consultation" className="py-20 sm:py-24 bg-[#F4F8FB] border-t border-slate-200/80">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Commitment & Mission Summary */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-sm font-medium text-[#C27803] tracking-wide">
              {t('Request a Consultation')}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-slate-900 tracking-tight text-balance">
              {t('Talk to an advisor before you decide')}
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              {t('Not sure which product fits, or want to talk through your numbers first? Send us a few details and an advisor will get back to you.')}
            </p>

            {/* Reach us directly */}
            <div>
              <p className="text-xs font-semibold text-slate-500">{t('Prefer to reach us directly?')}</p>
              <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {CONTACT_METHODS.map(({ label, value, href, Icon, tile, external }) => (
                  <li key={label}>
                    <a
                      href={href}
                      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      onClick={Icon === WhatsAppIcon ? () => trackEvent('WhatsApp clicked', { place: 'contact section' }) : undefined}
                      className="group flex items-center gap-3 h-full p-3.5 rounded-xl bg-[#FFFDF7] border border-slate-200 hover:border-[#082E43]/40 hover:shadow-md hover:shadow-[#082E43]/5 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#082E43]"
                    >
                      <span className={`flex items-center justify-center w-10 h-10 rounded-lg shrink-0 ${tile}`}>
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold text-slate-900 group-hover:text-[#082E43]">
                          {t(label)}
                        </span>
                        <span className="block text-xs text-slate-500 break-words">
                          {Icon === MapPin ? t(value) : value}
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6 border-t border-slate-200 space-y-4">
              <div>
                <p className="text-xs font-semibold text-slate-500">{t('What Happens Next')}</p>
                <ol className="mt-3 space-y-3 text-sm text-slate-700">
                  <li className="flex items-start gap-3">
                    <span className="font-mono text-xs font-semibold text-[#082E43] mt-0.5 tabular-nums">
                      01.
                    </span>
                    <span>
                      {t('We review your inquiry alongside your customer profile and requested solution.')}
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-mono text-xs font-semibold text-[#082E43] mt-0.5 tabular-nums">
                      02.
                    </span>
                    <span>
                      {t('An advisor schedules a tailored discussion covering documentation, affordability, or advisory scope.')}
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="font-mono text-xs font-semibold text-[#082E43] mt-0.5 tabular-nums">
                      03.
                    </span>
                    <span>
                      {t('You receive a clear, practical roadmap built for sustainable financial growth.')}
                    </span>
                  </li>
                </ol>
              </div>
            </div>
          </div>

          {/* Right Form Container */}
          <div className="lg:col-span-7 bg-[#FFFDF7] border border-slate-200 rounded-2xl p-5 sm:p-8 lg:p-10">
            {submittedRef ? (
              <div className="py-6 space-y-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="w-6 h-6 text-[#073035] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-slate-900">
                      {t('Consultation request recorded')}
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">
                      {t('Thank you, {name}. Your inquiry regarding {service} has been prepared with reference {ref}.', {
                        name: fullName,
                        service: t(selectedService),
                        ref: submittedRef,
                      })}
                    </p>
                  </div>
                </div>

                <div className="p-5 bg-[#F4F8FB] border border-slate-200 rounded-xl space-y-2 text-sm text-slate-700">
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-500">{t('Customer Profile')}</span>
                    <span className="font-medium text-slate-900">{t(customerGroup)}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-500">{t('Service Requested')}</span>
                    <span className="font-medium text-slate-900 text-right">{t(selectedService)}</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-500">{t('Contact Details')}</span>
                    <span className="font-medium text-slate-900 text-right">
                      {email} · {phone}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-slate-500 leading-relaxed">
                  {t('All credit products remain subject to affordability assessment and applicable lending requirements. Independent audit services are offered where appropriately authorized.')}
                </p>

                <button
                  type="button"
                  onClick={handleReset}
                  className="px-5 py-2.5 text-sm font-medium text-[#082E43] bg-[#FFFDF7] border border-slate-300 hover:border-[#082E43] rounded-lg transition-colors cursor-pointer"
                >
                  {t('Submit Another Inquiry')}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="relative space-y-5">
                <input
                  ref={honeypotRef}
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="absolute -left-[9999px] w-px h-px opacity-0"
                />
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 tracking-tight">
                    {t('Request a Financial Consultation')}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1">
                    {t('Share your details and preferred product or advisory service below.')}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="full-name"
                      className="block text-sm font-medium text-slate-700 mb-1.5"
                    >
                      {t('Full Name / Business Name')}
                    </label>
                    <input
                      id="full-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={t('e.g. Grace N. / Horizon Craft Ltd')}
                      className="w-full min-w-0 px-3.5 py-2.5 text-base sm:text-sm bg-[#FFFDF7] border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#082E43] focus:ring-1 focus:ring-[#082E43]"
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{t(errors.fullName)}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="customer-profile"
                      className="block text-sm font-medium text-slate-700 mb-1.5"
                    >
                      {t('Customer Profile')}
                    </label>
                    <select
                      id="customer-profile"
                      value={customerGroup}
                      onChange={(e) => setCustomerGroup(e.target.value)}
                      className="w-full min-w-0 px-3.5 py-2.5 text-base sm:text-sm bg-[#FFFDF7] border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-[#082E43] focus:ring-1 focus:ring-[#082E43]"
                    >
                      {CUSTOMER_PROFILES.map((profile) => (
                        <option key={profile} value={profile}>
                          {t(profile)}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="email-address"
                      className="block text-sm font-medium text-slate-700 mb-1.5"
                    >
                      {t('Email Address')}
                    </label>
                    <input
                      id="email-address"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full min-w-0 px-3.5 py-2.5 text-base sm:text-sm bg-[#FFFDF7] border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#082E43] focus:ring-1 focus:ring-[#082E43]"
                    />
                    {errors.email && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{t(errors.email)}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone-number"
                      className="block text-sm font-medium text-slate-700 mb-1.5"
                    >
                      {t('Phone Number')}
                    </label>
                    <input
                      id="phone-number"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="078 123 4567"
                      inputMode="tel"
                      autoComplete="tel"
                      maxLength={20}
                      className="w-full min-w-0 px-3.5 py-2.5 text-base sm:text-sm bg-[#FFFDF7] border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#082E43] focus:ring-1 focus:ring-[#082E43]"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{t(errors.phone)}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="service-interest"
                    className="block text-sm font-medium text-slate-700 mb-1.5"
                  >
                    {t('Product or Service of Interest')}
                  </label>
                  <select
                    id="service-interest"
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="w-full min-w-0 px-3.5 py-2.5 text-base sm:text-sm bg-[#FFFDF7] border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-[#082E43] focus:ring-1 focus:ring-[#082E43]"
                  >
                    <optgroup label={t('Credit and Loan Products')}>
                      {FINANCIAL_SERVICES.filter((s) => s.category === 'credit').map((s) => (
                        <option key={s.id} value={s.title}>
                          {t(s.title)}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label={t('Financial Advisory and Business Support Services')}>
                      {FINANCIAL_SERVICES.filter((s) => s.category === 'advisory').map((s) => (
                        <option key={s.id} value={s.title}>
                          {t(s.title)}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-notes"
                    className="block text-sm font-medium text-slate-700 mb-1.5"
                  >
                    {t('Goals or Financing Summary (Optional)')}
                  </label>
                  <textarea
                    id="inquiry-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={t('Briefly describe your business need, financing goal, or advisory support request...')}
                    className="w-full min-w-0 px-3.5 py-2.5 text-base sm:text-sm bg-[#FFFDF7] border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#082E43] focus:ring-1 focus:ring-[#082E43]"
                  />
                </div>

                {sendError && (
                  <p role="alert" className="flex items-start gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{sendError}</span>
                  </p>
                )}

                {TEST_MODE && (
                  <p className="p-3 rounded-lg bg-amber-50 border border-amber-300 text-sm text-amber-900">
                  🧪 <strong>Test mode:</strong> nothing is sent to SIBONTA. Both emails go only to the email address you enter.
                </p>
                )}

                <HumanCheck ref={humanRef} action="enquiry" />

                <div className="pt-2 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {t('We use your details only to reply to your enquiry. See our')}{' '}
                    <a href="/privacy" target="_blank" rel="noopener" className="font-semibold text-[#082E43] underline underline-offset-2">
                      {t('Privacy Policy')}
                    </a>
                    .
                  </p>
                  <button
                    type="submit"
                    disabled={sending}
                    className="w-full sm:w-auto disabled:opacity-70 disabled:cursor-wait px-6 py-3 text-sm font-semibold text-white bg-[#082E43] hover:bg-[#05202F] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C27803]"
                  >
                    {t(sending ? 'Sending…' : 'Submit Inquiry')}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
