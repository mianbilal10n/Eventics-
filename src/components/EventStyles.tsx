import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { BusinessConfig } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';
import { ResilientImage } from './ResilientImage';
import { WhatsAppButton } from './WhatsAppButton';

interface EventStylesProps {
  onSelectStyle?: (styleTitle: string) => void;
}

export const EventStyles: React.FC<EventStylesProps> = ({ onSelectStyle }) => {
  const { t, isUrdu } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const styles = BusinessConfig.eventStyles.filter((s) => s.confirmed);
  const [activeIndex, setActiveIndex] = useState(0);

  const activeStyle = styles[activeIndex] || styles[0];
  if (!activeStyle) return null;

  const handleExploreStyle = (styleTitle: string) => {
    if (onSelectStyle) {
      onSelectStyle(styleTitle);
    }
    const el = document.getElementById('planner');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="styles" className="w-full bg-[#F6F4EF] py-20 lg:py-28 border-b border-[#E5E2DA]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="max-w-[700px] mb-12 lg:mb-14">
          <span
            className={`block text-[#B8963E] text-xs tracking-[0.22em] uppercase mb-3 ${
              isUrdu ? 'font-urdu text-sm tracking-normal' : 'font-sans-luxury font-medium'
            }`}
          >
            {t.styles.eyebrow}
          </span>
          <h2
            className={`text-balance text-[#0A0A0A] mb-4 ${
              isUrdu
                ? 'urdu-heading text-3xl sm:text-4xl'
                : 'font-display text-3xl sm:text-4xl lg:text-[46px] leading-[1.12] font-normal'
            }`}
          >
            {t.styles.heading}
          </h2>
          <p
            className={`text-[#6B6B6B] text-[15px] sm:text-base leading-relaxed ${
              isUrdu ? 'urdu-prose' : 'font-sans-luxury'
            }`}
          >
            {t.styles.subtitle}
          </p>
        </div>

        {/* Desktop Interactive Editorial Tabs + Featured Showcase */}
        <div className="hidden lg:block">
          {/* Style Tabs */}
          <div
            role="tablist"
            aria-label={t.styles.heading}
            className="grid grid-cols-4 border border-[#E5E2DA] bg-[#FFFFFF] mb-8"
          >
            {styles.map((style, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={style.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(idx)}
                  className={`px-6 py-5 text-start transition-colors border-e last:border-e-0 border-[#E5E2DA] cursor-pointer relative ${
                    isSelected ? 'bg-[#0A0A0A] text-[#FAF8F3]' : 'bg-[#FFFFFF] text-[#0A0A0A] hover:bg-[#FAF8F3]'
                  }`}
                >
                  <span
                    className={`block text-[11px] tracking-[0.2em] tabular-nums mb-1 ${
                      isSelected ? 'text-[#D4B45C]' : 'text-[#B8963E]'
                    }`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={`block whitespace-nowrap truncate ${
                      isUrdu ? 'font-urdu text-lg' : 'font-editorial text-lg font-normal'
                    }`}
                  >
                    {isUrdu ? style.titleUr : style.titleEn}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Showcase Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStyle.id}
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="grid grid-cols-12 bg-[#FFFFFF] border border-[#E5E2DA] items-stretch"
            >
              <div className="col-span-7 relative min-h-[460px] overflow-hidden bg-[#FAF8F3]">
                <ResilientImage
                  src={activeStyle.image}
                  alt={isUrdu ? activeStyle.imageAltUr : activeStyle.imageAltEn}
                  objectPosition={activeStyle.objectPosition || 'center'}
                  className="w-full h-full object-cover"
                  fallbackTitle={isUrdu ? activeStyle.titleUr : activeStyle.titleEn}
                />
              </div>

              <div className="col-span-5 p-10 xl:p-12 flex flex-col justify-between">
                <div>
                  <span
                    className={`block text-xs tracking-[0.18em] uppercase text-[#B8963E] mb-3 ${
                      isUrdu ? 'font-urdu text-sm tracking-normal' : ''
                    }`}
                  >
                    {isUrdu ? activeStyle.subtitleUr : activeStyle.subtitleEn}
                  </span>
                  <h3
                    className={`text-[#0A0A0A] mb-5 ${
                      isUrdu
                        ? 'urdu-heading text-3xl'
                        : 'font-display text-4xl font-normal'
                    }`}
                  >
                    {isUrdu ? activeStyle.titleUr : activeStyle.titleEn}
                  </h3>
                  <div className="w-12 h-[1px] bg-[#B8963E] mb-5" aria-hidden="true" />
                  <p
                    className={`text-[#6B6B6B] text-[15px] leading-[1.8] mb-7 ${
                      isUrdu ? 'urdu-prose' : ''
                    }`}
                  >
                    {isUrdu ? activeStyle.descriptionUr : activeStyle.descriptionEn}
                  </p>

                  <div className="pt-5 border-t border-[#E5E2DA]">
                    <span
                      className={`block text-[11px] uppercase tracking-[0.18em] text-[#6B6B6B] mb-1.5 ${
                        isUrdu ? 'font-urdu text-xs tracking-normal' : ''
                      }`}
                    >
                      {t.styles.paletteLabel}
                    </span>
                    <span
                      className={`text-sm text-[#0A0A0A] ${
                        isUrdu ? 'urdu-prose' : 'font-medium'
                      }`}
                    >
                      {isUrdu ? activeStyle.paletteNotesUr : activeStyle.paletteNotesEn}
                    </span>
                  </div>
                </div>

                <div className="pt-8 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => handleExploreStyle(activeStyle.titleEn)}
                    className="px-6 py-3 text-xs tracking-[0.14em] uppercase font-medium border border-[#0A0A0A] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#FAF8F3] transition-colors cursor-pointer whitespace-nowrap min-h-[42px]"
                  >
                    {t.styles.exploreBtn}
                  </button>
                  <WhatsAppButton
                    topic={activeStyle.titleEn}
                    source={`event_style_${activeStyle.id}`}
                    variant="gold"
                    size="md"
                  />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Mobile / Tablet Stacked Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:hidden">
          {styles.map((style) => (
            <article
              key={style.id}
              className="bg-[#FFFFFF] border border-[#E5E2DA] flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#FAF8F3]">
                <ResilientImage
                  src={style.image}
                  alt={isUrdu ? style.imageAltUr : style.imageAltEn}
                  objectPosition={style.objectPosition || 'center'}
                  className="w-full h-full object-cover"
                  fallbackTitle={isUrdu ? style.titleUr : style.titleEn}
                />
              </div>
              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <span
                    className={`block text-[11px] tracking-[0.16em] uppercase text-[#B8963E] mb-2 ${
                      isUrdu ? 'font-urdu text-xs tracking-normal' : ''
                    }`}
                  >
                    {isUrdu ? style.subtitleUr : style.subtitleEn}
                  </span>
                  <h3
                    className={`text-[#0A0A0A] mb-3 ${
                      isUrdu ? 'urdu-heading text-2xl' : 'font-display text-2xl font-normal'
                    }`}
                  >
                    {isUrdu ? style.titleUr : style.titleEn}
                  </h3>
                  <p
                    className={`text-sm text-[#6B6B6B] leading-relaxed mb-5 ${
                      isUrdu ? 'urdu-prose' : ''
                    }`}
                  >
                    {isUrdu ? style.descriptionUr : style.descriptionEn}
                  </p>
                </div>
                <div className="pt-4 border-t border-[#E5E2DA] flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleExploreStyle(style.titleEn)}
                    className="px-4 py-2.5 text-xs tracking-[0.12em] uppercase font-medium border border-[#0A0A0A] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#FAF8F3] transition-colors cursor-pointer min-h-[42px]"
                  >
                    {t.styles.exploreBtn}
                  </button>
                  <WhatsAppButton
                    topic={style.titleEn}
                    source={`event_style_mobile_${style.id}`}
                    variant="gold"
                    size="sm"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
