import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowLeft, X, Check } from 'lucide-react';
import { BusinessConfig, ServiceItem } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';
import { ResilientImage } from './ResilientImage';
import { WhatsAppButton } from './WhatsAppButton';

export const ServicesSection: React.FC = () => {
  const { t, isUrdu } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const confirmedServices = BusinessConfig.services.filter((s) => s.confirmed);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedService(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  if (confirmedServices.length === 0) return null;

  return (
    <section id="services" className="w-full bg-[#FAF8F3] py-20 lg:py-28 border-b border-[#E5E2DA]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="max-w-[700px] mb-12 lg:mb-16">
          <span
            className={`block text-[#B8963E] text-xs tracking-[0.22em] uppercase mb-3 ${
              isUrdu ? 'font-urdu text-sm tracking-normal' : 'font-sans-luxury font-medium'
            }`}
          >
            {t.services.eyebrow}
          </span>
          <h2
            className={`text-balance text-[#0A0A0A] mb-4 ${
              isUrdu
                ? 'urdu-heading text-3xl sm:text-4xl'
                : 'font-display text-3xl sm:text-4xl lg:text-[46px] leading-[1.12] font-normal'
            }`}
          >
            {t.services.heading}
          </h2>
          <p
            className={`text-[#6B6B6B] text-[15px] sm:text-base leading-relaxed ${
              isUrdu ? 'urdu-prose' : 'font-sans-luxury'
            }`}
          >
            {t.services.subtitle}
          </p>
        </div>

        {/* Asymmetrical Editorial Service Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {confirmedServices.map((service, index) => {
            const isFeatured = index === 0 || index === 7;
            const title = isUrdu ? service.titleUr : service.titleEn;
            const desc = isUrdu ? service.descriptionUr : service.descriptionEn;
            const alt = isUrdu ? service.imageAltUr : service.imageAltEn;

            return (
              <motion.article
                key={service.id}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.45, delay: Math.min((index % 3) * 0.06, 0.18) }}
                className={`group bg-[#FFFFFF] border border-[#E5E2DA] hover:border-[#B8963E] transition-colors duration-300 flex flex-col ${
                  isFeatured ? 'lg:col-span-2' : ''
                }`}
              >
                <div
                  className={`relative overflow-hidden bg-[#F6F4EF] ${
                    isFeatured ? 'aspect-[16/9] lg:aspect-[21/10]' : 'aspect-[4/3]'
                  }`}
                >
                  <ResilientImage
                    src={service.image}
                    alt={alt}
                    objectPosition={service.objectPosition || 'center'}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    fallbackTitle={title}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/25 via-transparent to-transparent pointer-events-none"
                  />
                </div>

                <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="text-[11px] font-sans-luxury tracking-[0.2em] text-[#B8963E] tabular-nums">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <h3
                      className={`text-[#0A0A0A] mb-2.5 ${
                        isUrdu
                          ? 'urdu-heading text-2xl'
                          : 'font-editorial text-xl sm:text-2xl font-normal'
                      }`}
                    >
                      {title}
                    </h3>
                    <p
                      className={`text-[#6B6B6B] text-sm leading-relaxed mb-6 ${
                        isUrdu ? 'urdu-prose' : 'font-sans-luxury'
                      }`}
                    >
                      {desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E5E2DA] flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedService(service)}
                      className={`inline-flex items-center gap-1.5 text-xs tracking-[0.14em] uppercase font-medium text-[#0A0A0A] hover:text-[#B8963E] transition-colors cursor-pointer py-1.5 ${
                        isUrdu ? 'font-urdu text-sm tracking-normal' : ''
                      }`}
                    >
                      <span>{t.services.exploreLink}</span>
                      {isUrdu ? (
                        <ArrowLeft className="w-3.5 h-3.5" />
                      ) : (
                        <ArrowRight className="w-3.5 h-3.5" />
                      )}
                    </button>

                    <WhatsAppButton
                      topic={service.whatsappTopicEn}
                      source={`service_card_${service.slug}`}
                      variant="outline"
                      size="sm"
                    />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-[#0A0A0A]/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            onClick={() => setSelectedService(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
          >
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl bg-[#FAF8F3] border border-[#E5E2DA] overflow-hidden shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label={t.services.modalClose}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-[#FAF8F3]/95 border border-[#E5E2DA] flex items-center justify-center text-[#0A0A0A] hover:border-[#B8963E] hover:text-[#B8963E] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="aspect-[16/9] bg-[#F6F4EF] overflow-hidden">
                <ResilientImage
                  src={selectedService.image}
                  alt={isUrdu ? selectedService.imageAltUr : selectedService.imageAltEn}
                  objectPosition={selectedService.objectPosition || 'center'}
                  className="w-full h-full object-cover"
                  fallbackTitle={isUrdu ? selectedService.titleUr : selectedService.titleEn}
                />
              </div>

              <div className="p-6 sm:p-8">
                <h3
                  id="service-modal-title"
                  className={`text-[#0A0A0A] mb-3 ${
                    isUrdu
                      ? 'urdu-heading text-2xl sm:text-3xl'
                      : 'font-display text-2xl sm:text-3xl font-normal'
                  }`}
                >
                  {isUrdu ? selectedService.titleUr : selectedService.titleEn}
                </h3>
                <p
                  className={`text-[#6B6B6B] text-sm sm:text-base leading-relaxed mb-6 ${
                    isUrdu ? 'urdu-prose' : ''
                  }`}
                >
                  {isUrdu ? selectedService.descriptionUr : selectedService.descriptionEn}
                </p>

                <div className="mb-7 pt-5 border-t border-[#E5E2DA]">
                  <h4
                    className={`text-xs uppercase tracking-[0.18em] text-[#B8963E] mb-3 ${
                      isUrdu ? 'font-urdu text-sm tracking-normal' : 'font-medium'
                    }`}
                  >
                    {t.services.modalHighlights}
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {(isUrdu ? selectedService.highlightsUr : selectedService.highlightsEn).map(
                      (hl) => (
                        <li
                          key={hl}
                          className={`flex items-center gap-2 text-sm text-[#0A0A0A] ${
                            isUrdu ? 'urdu-prose' : ''
                          }`}
                        >
                          <Check className="w-4 h-4 text-[#B8963E] shrink-0" />
                          <span>{hl}</span>
                        </li>
                      )
                    )}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  <WhatsAppButton
                    topic={selectedService.whatsappTopicEn}
                    source={`service_modal_${selectedService.slug}`}
                    variant="gold"
                    size="md"
                  />
                  <a
                    href="#planner"
                    onClick={() => setSelectedService(null)}
                    className="text-xs uppercase tracking-[0.15em] text-[#6B6B6B] hover:text-[#0A0A0A] underline underline-offset-4"
                  >
                    {t.nav.planner}
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
