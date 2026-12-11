import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

export const HowItWorks: React.FC = () => {
  const { t, isUrdu } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="process" className="w-full bg-[#FAF8F3] py-20 lg:py-28 border-b border-[#E5E2DA]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center max-w-[680px] mx-auto mb-14 lg:mb-16">
          <span
            className={`block text-[#B8963E] text-xs tracking-[0.22em] uppercase mb-3 ${
              isUrdu ? 'font-urdu text-sm tracking-normal' : 'font-sans-luxury font-medium'
            }`}
          >
            {t.howItWorks.eyebrow}
          </span>
          <h2
            className={`text-balance text-[#0A0A0A] mb-4 ${
              isUrdu
                ? 'urdu-heading text-3xl sm:text-4xl'
                : 'font-display text-3xl sm:text-4xl lg:text-[46px] leading-[1.12] font-normal'
            }`}
          >
            {t.howItWorks.heading}
          </h2>
          <p
            className={`text-[#6B6B6B] text-[15px] sm:text-base leading-relaxed ${
              isUrdu ? 'urdu-prose' : 'font-sans-luxury'
            }`}
          >
            {t.howItWorks.subtitle}
          </p>
        </div>

        {/* Four Steps Connected by Delicate Gold Line */}
        <div className="relative">
          {/* Desktop Connecting Gold Line */}
          <motion.div
            initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            style={{ originX: isUrdu ? 1 : 0 }}
            aria-hidden="true"
            className="hidden lg:block absolute top-[26px] left-[10%] right-[10%] h-[1px] bg-[#B8963E]/60"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6 relative z-10">
            {t.howItWorks.steps.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex flex-col items-start lg:items-center lg:text-center"
              >
                <div className="w-[52px] h-[52px] bg-[#FAF8F3] border border-[#B8963E] flex items-center justify-center mb-6">
                  <span className="font-display text-xl text-[#B8963E] tabular-nums">
                    {step.number}
                  </span>
                </div>
                <h3
                  className={`text-[#0A0A0A] mb-2.5 ${
                    isUrdu
                      ? 'urdu-heading text-xl'
                      : 'font-editorial text-xl font-normal'
                  }`}
                >
                  {step.title}
                </h3>
                <p
                  className={`text-sm text-[#6B6B6B] leading-relaxed max-w-[280px] ${
                    isUrdu ? 'urdu-prose' : 'font-sans-luxury'
                  }`}
                >
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
