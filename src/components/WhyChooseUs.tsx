import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Compass, Palette, Eye, Flower2, Layers, CalendarCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const ICONS = [Compass, Palette, Eye, Flower2, Layers, CalendarCheck];

export const WhyChooseUs: React.FC = () => {
  const { t, isUrdu } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="why-us" className="w-full bg-[#F6F4EF] py-20 lg:py-28 border-b border-[#E5E2DA]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-[700px] mb-12 lg:mb-16">
          <span
            className={`block text-[#B8963E] text-xs tracking-[0.22em] uppercase mb-3 ${
              isUrdu ? 'font-urdu text-sm tracking-normal' : 'font-sans-luxury font-medium'
            }`}
          >
            {t.whyChoose.eyebrow}
          </span>
          <h2
            className={`text-balance text-[#0A0A0A] mb-4 ${
              isUrdu
                ? 'urdu-heading text-3xl sm:text-4xl'
                : 'font-display text-3xl sm:text-4xl lg:text-[46px] leading-[1.12] font-normal'
            }`}
          >
            {t.whyChoose.heading}
          </h2>
          <p
            className={`text-[#6B6B6B] text-[15px] sm:text-base leading-relaxed ${
              isUrdu ? 'urdu-prose' : 'font-sans-luxury'
            }`}
          >
            {t.whyChoose.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.whyChoose.points.map((point, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <motion.div
                key={point.title}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="bg-[#FFFFFF] border border-[#E5E2DA] hover:border-[#B8963E] transition-colors p-7 sm:p-8 flex flex-col"
              >
                <div className="w-11 h-11 border border-[#E5E2DA] bg-[#FAF8F3] flex items-center justify-center text-[#B8963E] mb-6">
                  <Icon className="w-5 h-5 stroke-[1.5]" />
                </div>
                <h3
                  className={`text-[#0A0A0A] mb-2.5 ${
                    isUrdu
                      ? 'urdu-heading text-xl'
                      : 'font-editorial text-xl font-normal'
                  }`}
                >
                  {point.title}
                </h3>
                <p
                  className={`text-sm text-[#6B6B6B] leading-[1.75] ${
                    isUrdu ? 'urdu-prose' : 'font-sans-luxury'
                  }`}
                >
                  {point.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
