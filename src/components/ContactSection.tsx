import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Phone, Copy, Check, MapPin, Clock, Mail, ExternalLink } from 'lucide-react';
import { BusinessConfig } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';
import { WhatsAppButton } from './WhatsAppButton';
import { WhatsAppQRCode } from './WhatsAppQRCode';

export const ContactSection: React.FC = () => {
  const { t, isUrdu } = useLanguage();
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setToastMessage(`${t.contact.copiedToast}: ${text}`);
      window.setTimeout(() => setToastMessage(null), 2600);
    } catch {
      // Clipboard API fallback ignored silently
    }
  };

  const hasAddress = Boolean(BusinessConfig.completeAddress.trim());
  const hasMapEmbed = Boolean(BusinessConfig.googleMapsEmbedUrl.trim());
  const hasDirections = Boolean(BusinessConfig.googleMapsDirectionsUrl.trim());
  const hasEmail = Boolean(BusinessConfig.businessEmail.trim());
  const hasHours = Boolean(BusinessConfig.workingHours.trim());
  const socialLinks = [
    { label: 'Instagram', url: BusinessConfig.instagramUrl },
    { label: 'Facebook', url: BusinessConfig.facebookUrl },
    { label: 'TikTok', url: BusinessConfig.tiktokUrl },
  ].filter((s) => Boolean(s.url.trim()));

  return (
    <section id="contact" className="w-full bg-[#FAF8F3] py-20 lg:py-28">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Details & Primary CTAs */}
          <div className="lg:col-span-7">
            <span
              className={`block text-[#B8963E] text-xs tracking-[0.22em] uppercase mb-3 ${
                isUrdu ? 'font-urdu text-sm tracking-normal' : 'font-sans-luxury font-medium'
              }`}
            >
              {t.contact.eyebrow}
            </span>
            <h2
              className={`text-balance text-[#0A0A0A] mb-4 ${
                isUrdu
                  ? 'urdu-heading text-3xl sm:text-4xl'
                  : 'font-display text-3xl sm:text-4xl lg:text-[46px] leading-[1.12] font-normal'
              }`}
            >
              {t.contact.heading}
            </h2>
            <p
              className={`text-[#6B6B6B] text-[15px] sm:text-base leading-relaxed max-w-[600px] mb-8 ${
                isUrdu ? 'urdu-prose' : 'font-sans-luxury'
              }`}
            >
              {t.contact.subtitle}
            </p>

            {/* Brand & Confirmed Contact Block */}
            <div className="bg-[#FFFFFF] border border-[#E5E2DA] p-6 sm:p-8 mb-6">
              <div className="pb-5 mb-6 border-b border-[#E5E2DA] flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="font-display text-2xl tracking-[0.18em] uppercase text-[#0A0A0A] block">
                    {BusinessConfig.businessName}
                  </span>
                  <span className="text-[11px] tracking-[0.2em] uppercase text-[#6B6B6B]">
                    {BusinessConfig.businessCategory}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-7">
                <div>
                  <span
                    className={`block text-[11px] uppercase tracking-[0.16em] text-[#6B6B6B] mb-1.5 ${
                      isUrdu ? 'font-urdu text-xs tracking-normal' : ''
                    }`}
                  >
                    {t.contact.phoneLabel}
                  </span>
                  <a
                    href={BusinessConfig.callUrl}
                    dir="ltr"
                    className="inline-block font-editorial text-2xl text-[#0A0A0A] hover:text-[#B8963E] transition-colors tabular-nums"
                  >
                    {BusinessConfig.displayPhone}
                  </a>
                </div>

                <div>
                  <span
                    className={`block text-[11px] uppercase tracking-[0.16em] text-[#6B6B6B] mb-1.5 ${
                      isUrdu ? 'font-urdu text-xs tracking-normal' : ''
                    }`}
                  >
                    {t.contact.whatsappLabel}
                  </span>
                  <span
                    dir="ltr"
                    className="inline-block font-editorial text-2xl text-[#0A0A0A] tabular-nums"
                  >
                    {BusinessConfig.internationalPhone}
                  </span>
                </div>

                {hasAddress && (
                  <div className="sm:col-span-2 pt-4 border-t border-[#E5E2DA]">
                    <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-[#6B6B6B] mb-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#B8963E]" />
                      <span>{t.contact.addressLabel}</span>
                    </span>
                    <p className="text-sm text-[#0A0A0A]">
                      {BusinessConfig.completeAddress}
                      {BusinessConfig.city ? `, ${BusinessConfig.city}` : ''}
                    </p>
                  </div>
                )}

                {hasHours && (
                  <div>
                    <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-[#6B6B6B] mb-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#B8963E]" />
                      <span>{t.contact.hoursLabel}</span>
                    </span>
                    <p className="text-sm text-[#0A0A0A]">{BusinessConfig.workingHours}</p>
                  </div>
                )}

                {hasEmail && (
                  <div>
                    <span className="flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-[#6B6B6B] mb-1.5">
                      <Mail className="w-3.5 h-3.5 text-[#B8963E]" />
                      <span>Email</span>
                    </span>
                    <a
                      href={`mailto:${BusinessConfig.businessEmail}`}
                      className="text-sm text-[#0A0A0A] hover:text-[#B8963E]"
                    >
                      {BusinessConfig.businessEmail}
                    </a>
                  </div>
                )}
              </div>

              {/* Primary Action Row */}
              <div className="flex flex-wrap items-center gap-3">
                <WhatsAppButton
                  source="contact_section"
                  variant="gold"
                  size="md"
                />

                <a
                  href={BusinessConfig.callUrl}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs tracking-[0.14em] uppercase font-medium bg-[#0A0A0A] text-[#FAF8F3] hover:bg-[#B8963E] transition-colors min-h-[42px] whitespace-nowrap"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{t.contact.callBtn}</span>
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy(BusinessConfig.displayPhone)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs tracking-[0.14em] uppercase font-medium border border-[#E5E2DA] text-[#0A0A0A] hover:border-[#B8963E] transition-colors cursor-pointer min-h-[42px] whitespace-nowrap"
                >
                  <Copy className="w-3.5 h-3.5 text-[#B8963E]" />
                  <span>{t.contact.copyNumberBtn}</span>
                </button>

                {hasAddress && (
                  <button
                    type="button"
                    onClick={() => handleCopy(BusinessConfig.completeAddress)}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs tracking-[0.14em] uppercase font-medium border border-[#E5E2DA] text-[#0A0A0A] hover:border-[#B8963E] transition-colors cursor-pointer min-h-[42px] whitespace-nowrap"
                  >
                    <Copy className="w-3.5 h-3.5 text-[#B8963E]" />
                    <span>{t.contact.copyAddressBtn}</span>
                  </button>
                )}

                {hasDirections && (
                  <a
                    href={BusinessConfig.googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 text-xs tracking-[0.14em] uppercase font-medium border border-[#E5E2DA] text-[#0A0A0A] hover:border-[#B8963E] transition-colors min-h-[42px] whitespace-nowrap"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-[#B8963E]" />
                    <span>{t.contact.directionsBtn}</span>
                  </a>
                )}
              </div>

              {/* Configured Social Links */}
              {socialLinks.length > 0 && (
                <div className="mt-6 pt-5 border-t border-[#E5E2DA] flex flex-wrap items-center gap-4">
                  <span className="text-xs uppercase tracking-[0.14em] text-[#6B6B6B]">
                    {t.contact.socialTitle}:
                  </span>
                  {socialLinks.map((soc) => (
                    <a
                      key={soc.label}
                      href={soc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs uppercase tracking-[0.14em] text-[#0A0A0A] hover:text-[#B8963E] underline underline-offset-4"
                    >
                      {soc.label}
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Verified Google Maps Embed (Only when configured) */}
            {hasAddress && hasMapEmbed && (
              <div className="border border-[#E5E2DA] bg-[#FFFFFF] p-2">
                <iframe
                  title="Eventics Location Map"
                  src={BusinessConfig.googleMapsEmbedUrl}
                  className="w-full h-[280px] border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            )}
          </div>

          {/* Right Column: WhatsApp QR Code (Hidden on compact mobile so layout stays clean) */}
          <div className="hidden sm:flex lg:col-span-5 flex-col items-center justify-center bg-[#FFFFFF] border border-[#E5E2DA] p-8 lg:p-10 text-center">
            <span
              className={`block text-xs tracking-[0.18em] uppercase text-[#B8963E] mb-3 ${
                isUrdu ? 'font-urdu text-sm tracking-normal' : 'font-medium'
              }`}
            >
              {BusinessConfig.businessName}
            </span>
            <h3
              className={`text-[#0A0A0A] mb-2 ${
                isUrdu ? 'urdu-heading text-2xl' : 'font-display text-2xl sm:text-3xl font-normal'
              }`}
            >
              {t.contact.qrTitle}
            </h3>
            <p
              className={`text-xs sm:text-sm text-[#6B6B6B] mb-6 max-w-[260px] ${
                isUrdu ? 'urdu-prose' : ''
              }`}
            >
              {t.contact.qrSubtitle}
            </p>

            <WhatsAppQRCode size={172} className="mb-5" />

            <span dir="ltr" className="text-xs tracking-[0.14em] text-[#6B6B6B] tabular-nums">
              {BusinessConfig.internationalPhone}
            </span>
          </div>
        </div>
      </div>

      {/* Confirmation Toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#0A0A0A] text-[#FAF8F3] border border-[#B8963E] px-5 py-3 shadow-xl flex items-center gap-2.5 text-sm"
          >
            <Check className="w-4 h-4 text-[#D4B45C] shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
