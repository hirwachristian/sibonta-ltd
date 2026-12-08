import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { motion, MotionConfig } from 'motion/react';
import {
  AlertCircle,
  AppWindow,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Code2,
  Headphones,
  Mail,
  MapPin,
  Phone,
  Server,
  ShieldCheck,
  ChevronDown,
  ExternalLink,
  Smartphone,
} from 'lucide-react';
import { LOGO_SRC as logo } from '../config/images';
import { COMPANY_CONTACT } from '../data/sibontaData';
import { IT_BUDGETS, IT_BUSINESS_TYPES, IT_SERVICES, IT_TIMELINES, type ItIcon } from '../data/itServices';
import { useLanguage } from '../i18n/LanguageContext';
import { LanguageSwitch } from '../components/Navbar';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { HumanCheck, type HumanCheckHandle } from '../components/HumanCheck';
import { fadeUp, Reveal, RevealGroup } from '../components/motion/Reveal';
import { validatePhone } from '../lib/validators';
import { trackEvent } from '../lib/analytics';
import { TEST_MODE, showCheckResult } from '../lib/testMode';
import { scrollToId, useSmoothAnchorScroll } from '../lib/smoothScroll';
import { WhatsAppIcon } from '../components/icons/WhatsAppIcon';

/**
 * IT Solutions portal (www.sibontafinance.com/it-services).
 * Same look as the "Go digital. Grow faster." flyer: royal blue, bold headline, six services,
 * and a request form where customers pick the services they want.
 */

/** SIBONTA website colours. */
const BLUE = '#082E43'; // navy (buttons, icons, headings)
const GOLD = '#C27803'; // section labels
const ICONS: Record<ItIcon, typeof AppWindow> = {
  website: AppWindow,
  mobile: Smartphone,
  hosting: Server,
  email: Mail,
  software: Code2,
  support: Headphones,
};

const STEPS = [
  { title: 'Tell us what you need', text: 'Choose the services below and describe your project in a few words.' },
  { title: 'Free consultation', text: 'Our team calls you to understand your goals, then sends a clear quote.' },
  { title: 'We build and support', text: 'We deliver your solution and stay with you for support and maintenance.' },
];

const REASONS = [
  { title: 'One trusted team', text: 'Websites, apps, hosting, email and support, all from one partner.' },
  { title: 'Local and reachable', text: 'Based in Kicukiro, Kigali. Call, WhatsApp or visit our office.' },
  { title: 'Clear quotes', text: 'You know the price and timeline before any work starts.' },
];

const SHOWCASE_FEATURES = [
  'English and Kinyarwanda, switched with one tap',
  'Online loan applications with automatic PDF copies',
  'Branded emails to the company and confirmations to customers',
  'Protection against spam and fake submissions',
  'Fast, secure and easy to use on any phone',
  'Visitor statistics and Google-ready business details',
];

const FAQS = [
  {
    q: 'How long does it take to build a website?',
    a: 'A simple business website usually takes 1 to 3 weeks. Online shops and custom systems take longer. We give you a clear timeline in your quote, before any work starts.',
  },
  {
    q: 'Will I own my website and domain name?',
    a: 'Yes. The domain name is registered in your business name, and the website and its content belong to you.',
  },
  {
    q: 'Can you update or fix my existing website?',
    a: 'Yes. We can improve, redesign, speed up or repair an existing website, or move it to more reliable hosting.',
  },
  {
    q: 'Do you offer support after delivery?',
    a: 'Yes. We train you to use what we build, and we offer ongoing support and maintenance so everything keeps running smoothly.',
  },
  {
    q: 'How do I pay?',
    a: 'After the free consultation you receive a clear quote. Payment terms, such as a deposit and the balance on delivery, are agreed with you before work begins.',
  },
];

const IT_WHATSAPP_MESSAGE = 'Hello SIBONTA, I would like to talk about IT Solutions for my business.';

export function ItServices() {
  const { t, lang } = useLanguage();
  useSmoothAnchorScroll();

  useEffect(() => {
    document.title = 'IT Solutions | SIBONTA Finance Ltd';
    trackEvent('IT portal opened', { language: lang });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Request form
  const [services, setServices] = useState<string[]>([]);
  const [fullName, setFullName] = useState('');
  const [business, setBusiness] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [businessType, setBusinessType] = useState('');
  const [timeline, setTimeline] = useState('');
  const [budget, setBudget] = useState(IT_BUDGETS[0]);
  const [details, setDetails] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [sentRef, setSentRef] = useState('');
  const [sendError, setSendError] = useState('');
  const honeypotRef = useRef<HTMLInputElement>(null);
  const humanRef = useRef<HumanCheckHandle>(null);
  const openedAt = useRef(Date.now());

  const toggleService = (title: string) =>
    setServices((list) => (list.includes(title) ? list.filter((s) => s !== title) : [...list, title]));

  /** "Request this service" on a card: tick it in the form and go there. */
  const requestService = (title: string) => {
    setServices((list) => (list.includes(title) ? list : [...list, title]));
    setErrors((e) => ({ ...e, services: '' }));
    requestAnimationFrame(() => scrollToId('request'));
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!services.length) e.services = 'Please choose at least one service.';
    if (fullName.trim().length < 2) e.fullName = 'Please enter your full name.';
    const phoneError = phone.trim() ? validatePhone(phone, { allowLandline: true }) : 'Please enter your phone number.';
    if (phoneError) e.phone = phoneError;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) e.email = 'Please enter a valid email address.';
    return e;
  };

  const handleSubmit = async (ev: FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      const first = ['services', 'fullName', 'phone', 'email'].find((k) => e[k]);
      document.getElementById(`it-${first}`)?.scrollIntoView({ block: 'center', behavior: 'smooth' });
      return;
    }
    setSending(true);
    setSendError('');
    const reference = `SIB-IT-${Date.now().toString().slice(-6)}`;
    try {
      const turnstileToken = (await humanRef.current?.waitForToken()) ?? '';
      const res = await fetch('/api/it-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          reference,
          services,
          fullName,
          business,
          phone,
          email,
          businessType,
          timeline,
          budget,
          details,
          lang,
          website: honeypotRef.current?.value ?? '',
          elapsedMs: Date.now() - openedAt.current,
          turnstileToken,
          ...(TEST_MODE && { test: true }),
        }),
      });
      showCheckResult(res);
      const body = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !body.ok) throw new Error(body.error || `Request failed (${res.status})`);
      setSentRef(reference);
      trackEvent('IT request sent', { language: lang, services: String(services.length) });
      requestAnimationFrame(() => scrollToId('request'));
    } catch {
      setSendError(
        t("We couldn't send your request. Please check your connection and try again, or call {phone}.", {
          phone: COMPANY_CONTACT.phone,
        }),
      );
    } finally {
      setSending(false);
      humanRef.current?.reset();
    }
  };

  const startOver = () => {
    setSentRef('');
    setServices([]);
    setDetails('');
    setErrors({});
    openedAt.current = Date.now();
  };

  const input =
    'w-full min-w-0 px-3.5 py-2.5 text-base sm:text-sm bg-[#FFFDF7] border rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-1';
  const inputState = (key: string) =>
    errors[key] ? 'border-red-500 focus:border-red-600 focus:ring-red-600' : 'border-slate-300 focus:border-[#082E43] focus:ring-[#082E43]';

  return (
    <MotionConfig reducedMotion="user">
      <div id="top" className="it-portal min-h-screen flex flex-col bg-[#F4F8FB] text-slate-900">
        {/* ------------------------------------------------------------------ Header */}
        <header className="sticky top-0 z-40 bg-[#FFFDF7]/95 backdrop-blur-sm border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
            <a href="/" className="flex items-center gap-2.5 min-w-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#082E43]">
              <img src={logo} alt="SIBONTA Finance Ltd" width={44} height={44} className="w-11 h-11 shrink-0" />
              <span className="hidden min-[420px]:flex flex-col leading-tight">
                <span className="text-sm font-bold text-[#082E43]">SIBONTA</span>
                <span className="text-[11px] font-semibold tracking-[0.16em] uppercase" style={{ color: BLUE }}>
                  {t('IT Solutions')}
                </span>
              </span>
            </a>
            <nav aria-label={t('IT Solutions')} className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600">
              <a href="#it-services-list" className="hover:text-[#082E43]">{t('Services')}</a>
              <a href="#our-work" className="hover:text-[#082E43]">{t('Our work')}</a>
              <a href="#how-it-works" className="hover:text-[#082E43]">{t('How it works')}</a>
              <a href="#request" className="hover:text-[#082E43]">{t('Request a quote')}</a>
              <a href="/" className="hover:text-[#082E43]">{t('Finance services')}</a>
            </nav>
            <div className="flex items-center gap-1.5 sm:gap-3">
              <LanguageSwitch />
              <a
                href="#request"
                className="inline-flex items-center px-3 sm:px-5 py-2.5 text-[13px] sm:text-sm font-semibold text-white rounded-lg whitespace-nowrap hover:bg-[#05202F] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EAB308]"
                style={{ backgroundColor: BLUE }}
              >
                {t('Request a quote')}
              </a>
            </div>
          </div>
        </header>

        <main className="flex-1">
          {/* ---------------------------------------------------------------- Hero */}
          <section className="relative isolate overflow-hidden text-white" style={{ background: 'linear-gradient(135deg, #05202F 0%, #082E43 50%, #134A66 100%)' }}>
            <CircuitPattern />
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
              <motion.div
                initial="hidden"
                animate="visible"
                variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } } }}
              >
                <motion.p variants={fadeUp} className="text-xs sm:text-sm font-bold tracking-[0.28em] uppercase text-[#C9DFEA]">
                  {t('IT Solutions')}
                </motion.p>
                <motion.p variants={fadeUp} className="mt-3 text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-white/80">
                  {t('Launch your business into the digital space')}
                </motion.p>
                <motion.h1
                  variants={fadeUp}
                  className={`mt-5 ${lang === 'rw' ? 'text-[clamp(1.9rem,5.5vw,4rem)]' : 'text-[clamp(2.4rem,6vw,4.4rem)]'} font-extrabold uppercase leading-[1.02] tracking-tight text-balance break-words`}
                >
                  {t('Go digital.')}
                  <br />
                  {t('Grow faster.')}
                </motion.h1>
                <motion.span variants={fadeUp} aria-hidden="true" className="mt-7 block h-1.5 w-28 rounded-full bg-[#EAB308]" />
                <motion.p variants={fadeUp} className="mt-7 max-w-xl text-base sm:text-lg leading-relaxed text-white/90">
                  {t('We design, build and support the websites, apps and systems that put your business online and keep it running, all from one trusted team.')}
                </motion.p>
                <motion.div variants={fadeUp} className="mt-9 flex flex-wrap gap-3">
                  <a
                    href="#request"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#FFFDF7] text-[#082E43] font-semibold hover:bg-[#E6F0F5] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EAB308]"
                  >
                    {t('Request a quote')}
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#it-services-list"
                    className="inline-flex items-center px-6 py-3.5 rounded-lg border border-white/50 text-white font-semibold hover:bg-white/10 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {t('See our services')}
                  </a>
                  <a
                    href={`https://wa.me/${COMPANY_CONTACT.whatsapp}?text=${encodeURIComponent(t(IT_WHATSAPP_MESSAGE))}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent('WhatsApp clicked', { place: 'IT portal hero' })}
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg text-white font-semibold hover:bg-white/10 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <WhatsAppIcon className="w-5 h-5 text-[#25D366]" />
                    {t('Chat with our IT team')}
                  </a>
                </motion.div>
                <motion.ul variants={fadeUp} className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[#C9DFEA]">
                  {['Free consultation', 'Clear quote before work starts', 'Local support in Kigali'].map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[#EAB308]" aria-hidden="true" />
                      {t(item)}
                    </li>
                  ))}
                </motion.ul>
              </motion.div>
              <CodeWindow />
            </div>
          </section>

          {/* ---------------------------------------------------------------- Services */}
          <section id="it-services-list" className="py-16 sm:py-24 scroll-mt-16">
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
              <Reveal className="max-w-2xl">
                <p className="text-sm font-bold tracking-[0.2em] uppercase" style={{ color: GOLD }}>{t('Our services')}</p>
                <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#082E43] text-balance">
                  {t('Everything your business needs to go digital')}
                </h2>
                <p className="mt-4 text-base text-slate-600 leading-relaxed">
                  {t('Pick one service or combine several. We tailor every solution to your business and budget.')}
                </p>
              </Reveal>
              <RevealGroup stagger={0.07} className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {IT_SERVICES.map((s) => {
                  const Icon = ICONS[s.icon];
                  const chosen = services.includes(s.title);
                  return (
                    <motion.article
                      key={s.id}
                      variants={fadeUp}
                      className={`group flex flex-col p-6 rounded-2xl bg-[#FFFDF7] border transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#082E43]/10 ${
                        chosen ? 'border-[#082E43] ring-1 ring-[#082E43]' : 'border-slate-200'
                      }`}
                    >
                      <span className="flex items-center justify-center w-12 h-12 rounded-xl text-white" style={{ backgroundColor: BLUE }}>
                        <Icon className="w-6 h-6" aria-hidden="true" />
                      </span>
                      <h3 className="mt-5 text-lg font-bold text-[#082E43]">{t(s.title)}</h3>
                      <p className="mt-2 text-sm text-slate-600 leading-relaxed">{t(s.summary)}</p>
                      <ul className="mt-4 space-y-1.5">
                        {s.includes.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-[13px] text-slate-700">
                            <Check className="w-4 h-4 mt-0.5 shrink-0" style={{ color: BLUE }} aria-hidden="true" />
                            <span>{t(item)}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-auto pt-5">
                        <button
                          type="button"
                          onClick={() => requestService(s.title)}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold hover:gap-2.5 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#082E43] rounded"
                          style={{ color: BLUE }}
                        >
                          {chosen ? t('Added to your request') : t('Request this service')}
                          {chosen ? <Check className="w-4 h-4" aria-hidden="true" /> : <ArrowRight className="w-4 h-4" aria-hidden="true" />}
                        </button>
                      </div>
                    </motion.article>
                  );
                })}
              </RevealGroup>
            </div>
          </section>

          {/* ---------------------------------------------------------------- Our work */}
          <section id="our-work" className="py-16 sm:py-24 bg-[#E6F0F5] border-t border-slate-200 scroll-mt-16">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-14 items-center">
              <Reveal>
                {/* Browser frame with a real screenshot of a project we built */}
                <div className="rounded-2xl overflow-hidden bg-[#FFFDF7] border border-slate-200 shadow-xl shadow-[#082E43]/10">
                  <div className="flex items-center gap-1.5 px-4 py-2.5 bg-[#F4F8FB] border-b border-slate-200">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
                    <span className="ml-3 flex-1 truncate rounded-md bg-white border border-slate-200 px-3 py-1 text-xs text-slate-500">
                      www.sibontafinance.com
                    </span>
                  </div>
                  <img
                    src="/images/sibonta-home-preview.jpg"
                    width={1200}
                    height={630}
                    loading="lazy"
                    decoding="async"
                    alt={t('Screenshot of the SIBONTA Finance Ltd website home page')}
                    className="block w-full h-auto"
                  />
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="text-sm font-bold tracking-[0.2em] uppercase" style={{ color: GOLD }}>{t('Our work')}</p>
                <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#082E43] text-balance">
                  {t('SIBONTA Finance website')}
                </h2>
                <p className="mt-4 text-base text-slate-600 leading-relaxed">
                  {t('The website you are on right now: a complete platform for a financial services company in Kigali, designed, built and maintained by our team.')}
                </p>
                <ul className="mt-6 space-y-2.5">
                  {SHOWCASE_FEATURES.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Check className="w-4 h-4 mt-0.5 shrink-0 text-[#C27803]" aria-hidden="true" />
                      <span>{t(f)}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="/"
                  className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#082E43] hover:text-[#C27803] transition-colors"
                >
                  {t('Visit the website')}
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              </Reveal>
            </div>
          </section>

          {/* ---------------------------------------------------------------- How it works */}
          <section id="how-it-works" className="py-16 sm:py-20 bg-[#FFFDF7] border-y border-slate-200 scroll-mt-16">
            <div className="max-w-6xl mx-auto px-4 sm:px-6">
              <Reveal className="max-w-2xl">
                <p className="text-sm font-bold tracking-[0.2em] uppercase" style={{ color: GOLD }}>{t('How it works')}</p>
                <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#082E43]">{t('From idea to launch in 3 steps')}</h2>
              </Reveal>
              <RevealGroup stagger={0.1} className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
                {STEPS.map((step, i) => (
                  <motion.div key={step.title} variants={fadeUp} className="relative p-6 rounded-2xl bg-[#F4F8FB] border border-slate-200">
                    <span className="text-5xl font-extrabold leading-none text-[#C27803]/25 tabular-nums">0{i + 1}</span>
                    <h3 className="mt-3 text-lg font-bold text-[#082E43]">{t(step.title)}</h3>
                    <p className="mt-2 text-sm text-slate-600 leading-relaxed">{t(step.text)}</p>
                  </motion.div>
                ))}
              </RevealGroup>
              <RevealGroup stagger={0.08} className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
                {REASONS.map((r) => (
                  <motion.div key={r.title} variants={fadeUp} className="flex gap-3">
                    <ShieldCheck className="w-6 h-6 shrink-0" style={{ color: BLUE }} aria-hidden="true" />
                    <div>
                      <p className="font-bold text-[#082E43]">{t(r.title)}</p>
                      <p className="mt-1 text-sm text-slate-600">{t(r.text)}</p>
                    </div>
                  </motion.div>
                ))}
              </RevealGroup>
            </div>
          </section>

          {/* ---------------------------------------------------------------- FAQ */}
          <section id="it-faq" className="py-16 sm:py-20 scroll-mt-16">
            <div className="max-w-3xl mx-auto px-4 sm:px-6">
              <Reveal className="text-center">
                <p className="text-sm font-bold tracking-[0.2em] uppercase" style={{ color: GOLD }}>{t('FAQ')}</p>
                <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#082E43]">{t('Questions we often hear')}</h2>
              </Reveal>
              <div className="mt-8 rounded-2xl border border-slate-200 bg-[#FFFDF7] divide-y divide-slate-200 overflow-hidden">
                {FAQS.map((f) => (
                  <details key={f.q} className="group">
                    <summary className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 cursor-pointer list-none font-semibold text-[#082E43] hover:bg-[#F4F8FB] [&::-webkit-details-marker]:hidden">
                      <span>{t(f.q)}</span>
                      <ChevronDown className="w-5 h-5 shrink-0 text-slate-500 transition-transform group-open:rotate-180" aria-hidden="true" />
                    </summary>
                    <p className="px-5 sm:px-6 pb-5 -mt-1 text-[15px] text-slate-600 leading-relaxed">{t(f.a)}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>

          {/* ---------------------------------------------------------------- Request form */}
          <section id="request" className="py-16 sm:py-24 bg-[#E6F0F5] border-t border-slate-200 scroll-mt-16">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-14 items-start">
              <Reveal>
                <p className="text-sm font-bold tracking-[0.2em] uppercase" style={{ color: GOLD }}>{t('Request a quote')}</p>
                <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#082E43] text-balance">
                  {t('Let’s build your digital future together.')}
                </h2>
                <p className="mt-4 text-base text-slate-600 leading-relaxed">
                  {t('Tell us what you need. Our team will contact you, usually within one working day, with advice and a clear quote.')}
                </p>
                <ul className="mt-8 space-y-4 text-sm">
                  <ContactLine icon={<Phone className="w-4 h-4" />} label={t('Call or WhatsApp')} value={COMPANY_CONTACT.phone} href={`tel:${COMPANY_CONTACT.phone.replace(/\s/g, '')}`} />
                  <ContactLine icon={<Mail className="w-4 h-4" />} label={t('Email us')} value={COMPANY_CONTACT.email} href={`mailto:${COMPANY_CONTACT.email}`} />
                  <ContactLine icon={<MapPin className="w-4 h-4" />} label={t('Visit our office')} value={t(COMPANY_CONTACT.addressLines.join(', '))} href={COMPANY_CONTACT.mapsUrl} />
                </ul>
              </Reveal>

              <div className="bg-[#FFFDF7] border border-slate-200 rounded-2xl p-5 sm:p-8 shadow-sm">
                {sentRef ? (
                  <div className="py-6 text-center">
                    <CheckCircle2 className="mx-auto w-14 h-14 text-[#16A34A]" aria-hidden="true" />
                    <h3 className="mt-4 text-2xl font-extrabold text-[#082E43]">{t('Request sent')}</h3>
                    <p className="mt-2 text-slate-600 max-w-md mx-auto">
                      {t('Thank you, {name}. Our IT team will contact you shortly.', { name: fullName.split(' ')[0] })}
                    </p>
                    <p className="mt-5 inline-flex flex-col items-center px-6 py-3 rounded-xl bg-[#F4F8FB] border border-slate-200">
                      <span className="text-xs text-slate-500">{t('Your reference')}</span>
                      <span className="font-mono text-lg font-semibold text-[#082E43]">{sentRef}</span>
                    </p>
                    <div className="mt-6">
                      <button type="button" onClick={startOver} className="px-5 py-2.5 text-sm font-semibold rounded-lg border border-slate-300 hover:border-[#082E43] cursor-pointer">
                        {t('Send another request')}
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="relative space-y-6">
                    <input ref={honeypotRef} type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] w-px h-px opacity-0" />

                    {/* Services */}
                    <fieldset id="it-services">
                      <legend className="text-sm font-semibold text-slate-800">
                        {t('Which services do you need?')} <span className="text-red-600">*</span>
                      </legend>
                      <p className="text-xs text-slate-500 mt-0.5">{t('Choose one or more.')}</p>
                      <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {IT_SERVICES.map((s) => {
                          const Icon = ICONS[s.icon];
                          const on = services.includes(s.title);
                          return (
                            <label
                              key={s.id}
                              className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-colors ${
                                on ? 'border-[#082E43] bg-[#E6F0F5]' : errors.services ? 'border-red-400' : 'border-slate-300 hover:border-[#082E43]/60'
                              }`}
                            >
                              <input type="checkbox" checked={on} onChange={() => { toggleService(s.title); setErrors((e) => ({ ...e, services: '' })); }} className="w-4 h-4 accent-[#082E43] shrink-0" />
                              <Icon className="w-5 h-5 shrink-0" style={{ color: BLUE }} aria-hidden="true" />
                              <span className="text-sm font-medium text-slate-800">{t(s.title)}</span>
                            </label>
                          );
                        })}
                      </div>
                      <FieldError message={errors.services && t(errors.services)} />
                    </fieldset>

                    {/* Contact */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <Field label={t('Full name')} required error={errors.fullName && t(errors.fullName)}>
                        <input id="it-fullName" value={fullName} onChange={(e) => setFullName(e.target.value)} autoComplete="name" className={`${input} ${inputState('fullName')}`} />
                      </Field>
                      <Field label={t('Business / organisation (optional)')}>
                        <input value={business} onChange={(e) => setBusiness(e.target.value)} autoComplete="organization" className={`${input} ${inputState('business')}`} />
                      </Field>
                      <Field label={t('Phone number')} required error={errors.phone && t(errors.phone)}>
                        <input id="it-phone" type="tel" inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="078 123 4567" maxLength={20} autoComplete="tel" className={`${input} ${inputState('phone')}`} />
                      </Field>
                      <Field label={t('Email address')} required error={errors.email && t(errors.email)}>
                        <input id="it-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" className={`${input} ${inputState('email')}`} />
                      </Field>
                    </div>

                    {/* About the project */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <Field label={t('You are')}>
                        <select value={businessType} onChange={(e) => setBusinessType(e.target.value)} className={`${input} ${inputState('x')}`}>
                          <option value="">{t('Select…')}</option>
                          {IT_BUSINESS_TYPES.map((o) => <option key={o} value={o}>{t(o)}</option>)}
                        </select>
                      </Field>
                      <Field label={t('When do you need it?')}>
                        <select value={timeline} onChange={(e) => setTimeline(e.target.value)} className={`${input} ${inputState('x')}`}>
                          <option value="">{t('Select…')}</option>
                          {IT_TIMELINES.map((o) => <option key={o} value={o}>{t(o)}</option>)}
                        </select>
                      </Field>
                      <Field label={t('Budget (optional)')}>
                        <select value={budget} onChange={(e) => setBudget(e.target.value)} className={`${input} ${inputState('x')}`}>
                          {IT_BUDGETS.map((o) => <option key={o} value={o}>{t(o)}</option>)}
                        </select>
                      </Field>
                    </div>

                    <Field label={t('Tell us about your project (optional)')}>
                      <textarea
                        rows={4}
                        value={details}
                        onChange={(e) => setDetails(e.target.value)}
                        placeholder={t('e.g. We need a website with an online shop for our clothing business.')}
                        className={`${input} ${inputState('x')}`}
                      />
                    </Field>

                    {TEST_MODE && (
                      <p className="p-3 rounded-lg bg-amber-50 border border-amber-300 text-sm text-amber-900">
                        🧪 <strong>Test mode:</strong> nothing is sent to SIBONTA. Both emails go only to the email address you enter.
                      </p>
                    )}

                    <HumanCheck ref={humanRef} action="it-request" />

                    {sendError && (
                      <p role="alert" className="flex items-start gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800">
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{sendError}</span>
                      </p>
                    )}

                    <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3 pt-1">
                      <p className="text-xs text-slate-500 leading-relaxed">
                        {t('We use your details only to reply to your request. See our')}{' '}
                        <a href="/privacy" target="_blank" rel="noopener" className="font-semibold underline underline-offset-2" style={{ color: BLUE }}>
                          {t('Privacy Policy')}
                        </a>
                        .
                      </p>
                      <button
                        type="submit"
                        disabled={sending}
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white rounded-lg whitespace-nowrap hover:bg-[#05202F] disabled:opacity-70 disabled:cursor-wait cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EAB308]"
                        style={{ backgroundColor: BLUE }}
                      >
                        {t(sending ? 'Sending…' : 'Send request')}
                        {!sending && <ArrowRight className="w-4 h-4" aria-hidden="true" />}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </section>
        </main>

        {/* ------------------------------------------------------------------ Footer (like the flyer) */}
        <footer className="relative isolate overflow-hidden text-white" style={{ backgroundColor: '#134A66' }}>
          <CircuitPattern faint />
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 pb-24 lg:pb-10 grid gap-8 md:grid-cols-[1fr_auto] items-center">
            <div>
              <p className="text-lg font-bold">{t('Let’s build your digital future together.')}</p>
              <p className="mt-1 text-sm text-white/80">
                {t('IT Solutions by SIBONTA Finance Ltd')} · {COMPANY_CONTACT.phone} · {COMPANY_CONTACT.email}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
              <a href="/" className="inline-flex items-center gap-1.5 font-semibold hover:underline underline-offset-4">
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                {t('SIBONTA Finance services')}
              </a>
              <a href="/privacy" className="text-white/85 hover:underline underline-offset-4">{t('Privacy Policy')}</a>
              <a href="/terms" className="text-white/85 hover:underline underline-offset-4">{t('Terms of Use')}</a>
            </div>
          </div>
        </footer>

        <WhatsAppButton />
      </div>
    </MotionConfig>
  );
}

/* ---------------------------------------------------------------- small pieces */

function Field({ label, required, error, children }: { label: string; required?: boolean; error?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-slate-700 mb-1.5">
        {label}
        {required && <span className="text-red-600 ml-0.5" aria-hidden="true">*</span>}
      </span>
      {children}
      <FieldError message={error} />
    </label>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <span className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      {message}
    </span>
  );
}

function ContactLine({ icon, label, value, href }: { icon: ReactNode; label: string; value: string; href: string }) {
  return (
    <li>
      <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="group flex items-center gap-3">
        <span className="flex items-center justify-center w-10 h-10 rounded-full text-white shrink-0" style={{ backgroundColor: BLUE }}>
          {icon}
        </span>
        <span className="min-w-0">
          <span className="block text-xs text-slate-500">{label}</span>
          <span className="block font-semibold text-[#082E43] group-hover:underline underline-offset-2 break-words">{value}</span>
        </span>
      </a>
    </li>
  );
}

/** Faint circuit-board lines, like the flyer's background. */
function CircuitPattern({ faint = false }: { faint?: boolean }) {
  return (
    <svg aria-hidden="true" className="absolute inset-0 -z-10 w-full h-full" style={{ opacity: faint ? 0.12 : 0.18 }}>
      <defs>
        <pattern id={faint ? 'circuit-faint' : 'circuit'} width="160" height="160" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="#C9DFEA" strokeWidth="1.2">
            <path d="M0 40h50l20 20h40l20-20h30" />
            <path d="M0 120h30l20-20h60l20 20h30" />
            <path d="M80 0v30l-20 20v30" />
            <path d="M120 160v-30l20-20V80" />
          </g>
          <g fill="#C9DFEA">
            <circle cx="50" cy="40" r="3" />
            <circle cx="130" cy="40" r="3" />
            <circle cx="30" cy="120" r="3" />
            <circle cx="60" cy="80" r="3" />
            <circle cx="140" cy="80" r="3" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${faint ? 'circuit-faint' : 'circuit'})`} />
    </svg>
  );
}

/** Decorative code editor (like the flyer's code photo), drawn with text so it stays sharp and light. */
function CodeWindow() {
  const lines: [string, string][][] = [
    [['#C792EA', '<!doctype '], ['#82AAFF', 'html'], ['#C792EA', '>']],
    [['#C792EA', '<meta '], ['#FFCB6B', 'name'], ['#89DDFF', '='], ['#C3E88D', '"viewport"'], ['#C792EA', ' />']],
    [['#89DDFF', 'const '], ['#82AAFF', 'business'], ['#89DDFF', ' = '], ['#C3E88D', '"your company"'], ['#89DDFF', ';']],
    [['#89DDFF', 'function '], ['#82AAFF', 'goDigital'], ['#89DDFF', '() {']],
    [['#5A6B8C', '  // website, app, hosting, email'], ['#5A6B8C', '']],
    [['#F78C6C', '  launch'], ['#89DDFF', '('], ['#82AAFF', 'business'], ['#89DDFF', ');']],
    [['#F78C6C', '  support'], ['#89DDFF', '('], ['#C3E88D', '"24/7"'], ['#89DDFF', ');']],
    [['#89DDFF', '}']],
    [['#82AAFF', 'goDigital'], ['#89DDFF', '(); '], ['#5A6B8C', '// grow faster ✓']],
  ];
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, y: 24, rotate: -2 }}
      animate={{ opacity: 1, y: 0, rotate: -2 }}
      transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="hidden lg:block rounded-2xl bg-[#05202F]/95 border border-white/15 shadow-2xl shadow-black/30 overflow-hidden"
    >
      <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/10">
        <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
        <span className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
        <span className="w-3 h-3 rounded-full bg-[#28C840]" />
        <span className="ml-3 text-xs text-white/50 font-mono">sibonta-it.js</span>
      </div>
      <pre className="px-5 py-5 font-mono text-[13px] leading-7 overflow-hidden">
        {lines.map((parts, i) => (
          <div key={i} className="flex gap-4 whitespace-pre">
            <span className="w-5 text-right text-white/25 select-none">{i + 1}</span>
            <span>
              {parts.map(([color, text], j) => (
                <span key={j} style={{ color }}>
                  {text}
                </span>
              ))}
            </span>
          </div>
        ))}
      </pre>
    </motion.div>
  );
}
