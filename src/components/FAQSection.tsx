import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Plus, Minus } from 'lucide-react';
import { BusinessConfig } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';

export const FAQSection: React.FC = () => {
  const { t, isUrdu } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [openId, setOpenId] = useState<string | null>(BusinessConfig.faqs[0]?.id || null);

  return (
    <section id="faq" className="w-full bg-[#F6F4EF] py-20 lg:py-28 border-b border-[#E5E2DA]">
      <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center max-w-[660px] mx-auto mb-12 lg:mb-14">
          <span
            className={`block text-[#B8963E] text-xs tracking-[0.22em] uppercase mb-3 ${
              isUrdu ? 'font-urdu text-sm tracking-normal' : 'font-sans-luxury font-medium'
            }`}
          >
            {t.faq.eyebrow}
          </span>
          <h2
            className={`text-balance text-[#0A0A0A] mb-4 ${
              isUrdu
                ? 'urdu-heading text-3xl sm:text-4xl'
                : 'font-display text-3xl sm:text-4xl lg:text-[46px] leading-[1.12] font-normal'
            }`}
          >
            {t.faq.heading}
          </h2>
          <p
            className={`text-[#6B6B6B] text-[15px] sm:text-base leading-relaxed ${
              isUrdu ? 'urdu-prose' : 'font-sans-luxury'
            }`}
          >
            {t.faq.subtitle}
          </p>
        </div>

        <div className="bg-[#FFFFFF] border border-[#E5E2DA] divide-y divide-[#E5E2DA]">
          {BusinessConfig.faqs.map((item, idx) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-btn-${item.id}`;
            const question = isUrdu ? item.questionUr : item.questionEn;
            const answer = isUrdu ? item.answerUr : item.answerEn;

            return (
              <div key={item.id}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full px-6 sm:px-8 py-5 sm:py-6 flex items-center justify-between gap-4 text-start hover:bg-[#FAF8F3]/60 transition-colors cursor-pointer"
                  >
                    <span className="flex items-baseline gap-3.5">
                      <span className="text-xs text-[#B8963E] tabular-nums shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span
                        className={`text-[#0A0A0A] ${
                          isUrdu
                            ? 'urdu-heading text-lg sm:text-xl'
                            : 'font-editorial text-lg sm:text-xl font-normal'
                        }`}
                      >
                        {question}
                      </span>
                    </span>
                    <span
                      className={`w-8 h-8 border border-[#E5E2DA] flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? 'bg-[#0A0A0A] border-[#0A0A0A] text-[#D4B45C]'
                          : 'text-[#0A0A0A]'
                      }`}
                    >
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      transition={{ duration: 0.24, ease: 'easeOut' }}
                      className="overflow-hidden"
                    >
                      <div
                        className={`px-6 sm:px-8 pb-6 pt-1 ps-12 sm:ps-14 text-sm sm:text-[15px] text-[#6B6B6B] leading-[1.8] ${
                          isUrdu ? 'urdu-prose' : 'font-sans-luxury'
                        }`}
                      >
                        {answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
