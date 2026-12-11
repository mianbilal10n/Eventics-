import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { EVENTICS_IMAGES } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';
import { ResilientImage } from './ResilientImage';
import { WhatsAppButton } from './WhatsAppButton';

export const AboutSection: React.FC = () => {
  const { t, isUrdu } = useLanguage();
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="about" className="w-full bg-[#F6F4EF] py-20 lg:py-28 border-b border-[#E5E2DA]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Editorial Framed Photography */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative mx-auto max-w-[560px]">
              {/* Delicate Antique Gold Offset Frame */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -top-4 -left-4 w-full h-full border border-[#B8963E]/60 pointer-events-none"
              />
              {/* Main Image with Arch-Inspired Top Curve */}
              <div className="relative overflow-hidden bg-[#FFFFFF] border border-[#E5E2DA] p-2.5 sm:p-3">
                <div className="aspect-[4/3] overflow-hidden rounded-t-[140px] sm:rounded-t-[180px]">
                  <ResilientImage
                    src={EVENTICS_IMAGES.nikkahPavilion}
                    alt={
                      isUrdu
                        ? 'ایونٹکس کی جانب سے سفید پھولوں اور ریشمی پردوں کی خوبصورت آرائش'
                        : 'Editorial Nikkah floral canopy and silk drapery curated by Eventics'
                    }
                    className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                    fallbackTitle="Eventics"
                  />
                </div>
              </div>

              {/* Subtle Decorative Line Art Corner */}
              <svg
                viewBox="0 0 80 80"
                fill="none"
                aria-hidden="true"
                className="hidden sm:block absolute -bottom-6 -right-6 w-16 h-16 text-[#B8963E]/65 pointer-events-none"
              >
                <path d="M80 10V80H10" stroke="currentColor" strokeWidth="1" />
                <path d="M80 24V66H24" stroke="currentColor" strokeWidth="0.75" />
              </svg>
            </div>
          </motion.div>

          {/* Editorial Storytelling Copy */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-6 flex flex-col items-start"
          >
            <span
              className={`text-[#B8963E] text-xs tracking-[0.22em] uppercase mb-3 ${
                isUrdu ? 'font-urdu text-sm tracking-normal' : 'font-sans-luxury font-medium'
              }`}
            >
              {t.about.eyebrow}
            </span>

            <h2
              className={`text-balance text-[#0A0A0A] mb-6 ${
                isUrdu
                  ? 'urdu-heading text-3xl sm:text-4xl'
                  : 'font-display text-3xl sm:text-4xl lg:text-[46px] leading-[1.12] font-normal'
              }`}
            >
              {t.about.heading}
            </h2>

            <div className="w-16 h-[1px] bg-[#B8963E] mb-6" aria-hidden="true" />

            <p
              className={`text-[#6B6B6B] text-[15px] sm:text-base leading-[1.8] mb-4 ${
                isUrdu ? 'urdu-prose' : 'font-sans-luxury'
              }`}
            >
              {t.about.p1}
            </p>
            <p
              className={`text-[#6B6B6B] text-[15px] sm:text-base leading-[1.8] mb-8 ${
                isUrdu ? 'urdu-prose' : 'font-sans-luxury'
              }`}
            >
              {t.about.p2}
            </p>

            {/* Three Unboxed Editorial Pillars */}
            <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#E5E2DA] mb-8">
              {t.about.pillars.map((pillar) => (
                <div key={pillar.title} className="flex flex-col">
                  <h3
                    className={`text-[#0A0A0A] mb-1.5 ${
                      isUrdu
                        ? 'font-urdu text-lg'
                        : 'font-editorial text-base font-medium'
                    }`}
                  >
                    {pillar.title}
                  </h3>
                  <p
                    className={`text-xs sm:text-[13px] text-[#6B6B6B] leading-relaxed ${
                      isUrdu ? 'urdu-prose' : ''
                    }`}
                  >
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>

            <WhatsAppButton
              source="about_section"
              variant="dark"
              size="md"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
