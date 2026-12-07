import { motion } from 'motion/react';
import { COMPANY_CONTACT } from '../data/sibontaData';
import { WhatsAppIcon } from './icons/WhatsAppIcon';
import { useT } from '../i18n/LanguageContext';
import { trackEvent } from '../lib/analytics';

const MESSAGE = 'Hello SIBONTA Finance Ltd, I would like to ask about your services.';

/**
 * Round WhatsApp button that stays in the bottom-right corner of every page.
 * It sits below popups (z-40 vs z-50), so it never covers the loan form or FAQs.
 * On wider screens a "Chat with us" label slides out on hover or keyboard focus.
 */
export function WhatsAppButton() {
  const t = useT();
  const href = `https://wa.me/${COMPANY_CONTACT.whatsapp}?text=${encodeURIComponent(t(MESSAGE))}`;
  return (
    <motion.a
      href={href}
      onClick={() => trackEvent('WhatsApp clicked', { place: 'floating button' })}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t('Chat with SIBONTA Finance Ltd on WhatsApp (opens WhatsApp)')}
      className="group fixed z-40 flex items-center gap-3 right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] sm:right-6 sm:bottom-6 focus-visible:outline-none"
      initial={{ opacity: 0, scale: 0.6, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.2, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Label, shown on hover / focus on tablets and computers */}
      <span
        aria-hidden="true"
        className="hidden sm:block pointer-events-none whitespace-nowrap rounded-full bg-[#FFFDF7] px-4 py-2 text-sm font-semibold text-[#082E43] shadow-lg shadow-[#082E43]/15 border border-slate-200 opacity-0 translate-x-2 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0"
      >
        {t('Chat with us on WhatsApp')}
      </span>

      <span className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg shadow-[#082E43]/25 transition-transform duration-200 group-hover:scale-105 group-active:scale-95 group-focus-visible:ring-4 group-focus-visible:ring-[#082E43]/40">
        {/* Soft ring that pulses twice to draw attention, then stops */}
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#25D366] motion-safe:animate-[wa-ping_1.6s_ease-out_2s_2] opacity-0"
        />
        <WhatsAppIcon className="relative w-7 h-7" />
      </span>
    </motion.a>
  );
}
