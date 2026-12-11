import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  buildWhatsAppHref,
  getContextualWhatsAppMessage,
  trackWhatsAppClick,
} from '../utils/whatsapp';

interface WhatsAppButtonProps {
  message?: string;
  topic?: string;
  source: string;
  variant?: 'gold' | 'dark' | 'outline' | 'ivory' | 'text';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  children?: React.ReactNode;
}

const WhatsAppGlyph: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M12.031 2C6.506 2 2.028 6.477 2.028 12c0 1.763.462 3.485 1.339 5.002L2 22l5.125-1.344A9.946 9.946 0 0 0 12.031 22c5.524 0 10.002-4.477 10.002-10S17.555 2 12.031 2Zm5.826 14.132c-.246.693-1.425 1.321-1.969 1.404-.503.076-1.139.108-1.842-.115-.426-.135-.974-.318-1.673-.62-2.942-1.271-4.863-4.234-5.01-4.43-.147-.195-1.196-1.592-1.196-3.037s.756-2.155 1.024-2.448c.269-.293.586-.366.781-.366.196 0 .391.002.562.01.18.009.422-.068.66.504.244.586.83 2.026.904 2.173.073.146.122.317.024.513-.098.195-.146.317-.293.488-.146.171-.308.382-.44.513-.146.146-.299.305-.128.598.171.293.76 1.253 1.632 2.031 1.121.999 2.066 1.309 2.359 1.455.293.147.464.122.635-.073.171-.195.733-.854.928-1.147.196-.293.391-.244.66-.146.269.097 1.709.806 2.002.952.293.146.489.22.562.342.073.122.073.708-.173 1.4Z" />
  </svg>
);

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  message,
  topic,
  source,
  variant = 'gold',
  size = 'md',
  className = '',
  children,
}) => {
  const { isUrdu, t } = useLanguage();
  const finalMessage = message || getContextualWhatsAppMessage(topic, isUrdu);
  const href = buildWhatsAppHref(finalMessage);

  const variantClasses = {
    gold: 'bg-[#B8963E] text-[#FFFFFF] hover:bg-[#D4B45C] hover:text-[#0A0A0A] border border-transparent',
    dark: 'bg-[#0A0A0A] text-[#FAF8F3] hover:bg-[#B8963E] hover:text-[#FFFFFF] border border-[#0A0A0A] hover:border-[#B8963E]',
    outline:
      'bg-transparent text-[#0A0A0A] border border-[#B8963E] hover:bg-[#B8963E] hover:text-[#FFFFFF]',
    ivory:
      'bg-[#FAF8F3] text-[#0A0A0A] border border-[#FAF8F3] hover:bg-[#D4B45C] hover:border-[#D4B45C]',
    text: 'bg-transparent text-[#B8963E] hover:text-[#0A0A0A] border-b border-[#B8963E] px-0 py-1',
  };

  const sizeClasses =
    variant === 'text'
      ? 'text-xs tracking-[0.14em] uppercase font-medium'
      : {
          sm: 'px-4 py-2.5 text-xs tracking-[0.14em]',
          md: 'px-6 py-3 text-xs sm:text-[13px] tracking-[0.14em]',
          lg: 'px-7 py-3.5 text-[13px] tracking-[0.15em]',
        }[size];

  const label = children || (isUrdu ? t.nav.cta : 'Inquire on WhatsApp');

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick(source, topic || 'general')}
      className={`inline-flex items-center justify-center gap-2.5 uppercase font-medium whitespace-nowrap shrink-0 transition-colors duration-200 min-h-[42px] ${variantClasses[variant]} ${sizeClasses} ${className}`}
    >
      <WhatsAppGlyph className="w-4 h-4 shrink-0" />
      <span>{label}</span>
    </a>
  );
};

export const FloatingWhatsAppButton: React.FC = () => {
  const { isUrdu, t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [showGreeting, setShowGreeting] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowGreeting(true);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, []);

  const href = buildWhatsAppHref(getContextualWhatsAppMessage(undefined, isUrdu));

  return (
    <div
      className={`fixed z-40 bottom-4 sm:bottom-6 ${
        isUrdu ? 'left-4 sm:left-6 items-start' : 'right-4 sm:right-6 items-end'
      } flex flex-col gap-2.5 pb-[env(safe-area-inset-bottom)]`}
    >
      <AnimatePresence>
        {showGreeting && !dismissed && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="relative max-w-[270px] sm:max-w-[300px] bg-[#FFFFFF] border border-[#E5E2DA] shadow-lg p-4 pr-8"
          >
            <button
              type="button"
              onClick={() => setDismissed(true)}
              aria-label={t.floatingWhatsapp.dismiss}
              className="absolute top-2 right-2 p-1 text-[#6B6B6B] hover:text-[#0A0A0A] transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('floating_greeting', 'greeting_bubble')}
              className={`block text-[13px] leading-relaxed text-[#0A0A0A] hover:text-[#B8963E] transition-colors ${
                isUrdu ? 'urdu-prose text-right' : ''
              }`}
            >
              {t.floatingWhatsapp.greeting}
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.floatingWhatsapp.openChat}
        onClick={() => trackWhatsAppClick('floating_button', 'floating_fab')}
        className="relative w-14 h-14 sm:w-15 sm:h-15 rounded-full bg-[#25D366] text-[#FFFFFF] flex items-center justify-center shadow-lg hover:scale-105 transition-transform duration-200 focus-visible:ring-2 focus-visible:ring-[#B8963E]"
      >
        {!prefersReducedMotion && (
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-[#25D366] whatsapp-pulse-ring pointer-events-none"
          />
        )}
        <WhatsAppGlyph className="w-7 h-7 relative z-10" />
      </a>
    </div>
  );
};
