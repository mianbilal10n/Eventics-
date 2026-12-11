import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { BusinessConfig, PortfolioItem } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';
import { ResilientImage } from './ResilientImage';
import { WhatsAppButton } from './WhatsAppButton';

export const PortfolioGallery: React.FC = () => {
  const { t, isUrdu } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const filteredItems =
    activeCategory === 'All'
      ? BusinessConfig.portfolioItems
      : BusinessConfig.portfolioItems.filter((item) => item.category === activeCategory);

  const activeLightboxItem: PortfolioItem | null =
    lightboxIndex !== null && filteredItems[lightboxIndex] ? filteredItems[lightboxIndex] : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const scrollDesktopTrack = (direction: 'prev' | 'next') => {
    if (!trackRef.current) return;
    const amount = 460;
    const offset = direction === 'next' ? amount : -amount;
    trackRef.current.scrollBy({ left: isUrdu ? -offset : offset, behavior: 'smooth' });
  };

  return (
    <section id="portfolio" className="w-full bg-[#F6F4EF] py-20 lg:py-28 border-b border-[#E5E2DA]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-[700px]">
            <span
              className={`block text-[#B8963E] text-xs tracking-[0.22em] uppercase mb-3 ${
                isUrdu ? 'font-urdu text-sm tracking-normal' : 'font-sans-luxury font-medium'
              }`}
            >
              {t.portfolio.eyebrow}
            </span>
            <h2
              className={`text-balance text-[#0A0A0A] mb-3 ${
                isUrdu
                  ? 'urdu-heading text-3xl sm:text-4xl'
                  : 'font-display text-3xl sm:text-4xl lg:text-[46px] leading-[1.12] font-normal'
              }`}
            >
              {t.portfolio.heading}
            </h2>
            <p
              className={`text-[#6B6B6B] text-[15px] sm:text-base leading-relaxed ${
                isUrdu ? 'urdu-prose' : 'font-sans-luxury'
              }`}
            >
              {t.portfolio.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <WhatsAppButton
              topic={activeCategory === 'All' ? 'Event Styling' : activeCategory}
              source={`portfolio_category_${activeCategory.toLowerCase().replace(/\s+/g, '_')}`}
              variant="dark"
              size="md"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Portfolio categories"
          className="flex flex-wrap items-center gap-2 mb-6"
        >
          {BusinessConfig.portfolioCategories.map((cat) => {
            const selected = activeCategory === cat;
            const label =
              t.portfolio.categories[cat as keyof typeof t.portfolio.categories] || cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => {
                  setActiveCategory(cat);
                  setLightboxIndex(null);
                }}
                className={`px-3.5 py-2 text-xs tracking-[0.1em] uppercase transition-colors border whitespace-nowrap cursor-pointer ${
                  selected
                    ? 'bg-[#0A0A0A] text-[#FAF8F3] border-[#0A0A0A]'
                    : 'bg-[#FFFFFF] text-[#6B6B6B] border-[#E5E2DA] hover:border-[#B8963E] hover:text-[#0A0A0A]'
                } ${isUrdu ? 'font-urdu text-sm tracking-normal' : ''}`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* Visual Reference Notice */}
        <p className={`text-xs text-[#6B6B6B] mb-8 ${isUrdu ? 'urdu-prose' : ''}`}>
          {t.portfolio.disclaimer}
        </p>

        {/* Desktop: Horizontal Editorial Portfolio Experience */}
        <div className="hidden lg:block relative">
          <div className="flex items-center justify-end gap-2 mb-4">
            <button
              type="button"
              onClick={() => scrollDesktopTrack('prev')}
              aria-label={t.portfolio.prevImage}
              className="w-10 h-10 border border-[#E5E2DA] bg-[#FFFFFF] flex items-center justify-center text-[#0A0A0A] hover:border-[#B8963E] hover:text-[#B8963E] transition-colors cursor-pointer"
            >
              {isUrdu ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => scrollDesktopTrack('next')}
              aria-label={t.portfolio.nextImage}
              className="w-10 h-10 border border-[#E5E2DA] bg-[#FFFFFF] flex items-center justify-center text-[#0A0A0A] hover:border-[#B8963E] hover:text-[#B8963E] transition-colors cursor-pointer"
            >
              {isUrdu ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </button>
          </div>

          <div
            ref={trackRef}
            className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth"
            style={{ scrollbarWidth: 'thin', scrollbarColor: '#B8963E #E5E2DA' }}
          >
            {filteredItems.map((item, idx) => (
              <article
                key={item.id}
                className={`snap-start shrink-0 bg-[#FFFFFF] border border-[#E5E2DA] hover:border-[#B8963E] transition-colors flex flex-col ${
                  idx % 2 === 0 ? 'w-[440px]' : 'w-[360px]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`${t.portfolio.viewLarger}: ${isUrdu ? item.titleUr : item.titleEn}`}
                  className="group relative aspect-[4/3] w-full overflow-hidden bg-[#FAF8F3] cursor-pointer text-start"
                >
                  <ResilientImage
                    src={item.image}
                    alt={isUrdu ? item.imageAltUr : item.imageAltEn}
                    objectPosition={item.objectPosition || 'center'}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    fallbackTitle={isUrdu ? item.titleUr : item.titleEn}
                  />
                  <span className="absolute bottom-3 right-3 w-9 h-9 bg-[#0A0A0A]/80 text-[#FAF8F3] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </button>

                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <span
                      className={`block text-[11px] uppercase tracking-[0.16em] text-[#B8963E] mb-2 ${
                        isUrdu ? 'font-urdu text-xs tracking-normal' : ''
                      }`}
                    >
                      {isUrdu ? item.subtitleUr : item.subtitleEn}
                    </span>
                    <h3
                      className={`text-[#0A0A0A] mb-2 ${
                        isUrdu ? 'urdu-heading text-xl' : 'font-editorial text-xl font-normal'
                      }`}
                    >
                      {isUrdu ? item.titleUr : item.titleEn}
                    </h3>
                    <p
                      className={`text-xs text-[#6B6B6B] leading-relaxed mb-4 ${
                        isUrdu ? 'urdu-prose' : ''
                      }`}
                    >
                      {isUrdu ? item.descriptionUr : item.descriptionEn}
                    </p>
                  </div>

                  <WhatsAppButton
                    topic={item.category}
                    source={`portfolio_item_${item.id}`}
                    variant="text"
                    size="sm"
                    className="self-start"
                  />
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Mobile / Tablet: Vertical Masonry-Style Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:hidden">
          {filteredItems.map((item, idx) => (
            <article
              key={item.id}
              className="bg-[#FFFFFF] border border-[#E5E2DA] flex flex-col"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`${t.portfolio.viewLarger}: ${isUrdu ? item.titleUr : item.titleEn}`}
                className={`relative w-full overflow-hidden bg-[#FAF8F3] cursor-pointer ${
                  idx % 3 === 0 ? 'aspect-[4/3]' : 'aspect-[4/4]'
                }`}
              >
                <ResilientImage
                  src={item.image}
                  alt={isUrdu ? item.imageAltUr : item.imageAltEn}
                  objectPosition={item.objectPosition || 'center'}
                  className="w-full h-full object-cover"
                  fallbackTitle={isUrdu ? item.titleUr : item.titleEn}
                />
              </button>
              <div className="p-5 flex flex-col flex-1 justify-between">
                <div>
                  <span
                    className={`block text-[11px] uppercase tracking-[0.14em] text-[#B8963E] mb-1.5 ${
                      isUrdu ? 'font-urdu text-xs tracking-normal' : ''
                    }`}
                  >
                    {isUrdu ? item.subtitleUr : item.subtitleEn}
                  </span>
                  <h3
                    className={`text-[#0A0A0A] mb-2 ${
                      isUrdu ? 'urdu-heading text-xl' : 'font-editorial text-lg font-normal'
                    }`}
                  >
                    {isUrdu ? item.titleUr : item.titleEn}
                  </h3>
                  <p className={`text-xs text-[#6B6B6B] leading-relaxed mb-4 ${isUrdu ? 'urdu-prose' : ''}`}>
                    {isUrdu ? item.descriptionUr : item.descriptionEn}
                  </p>
                </div>
                <WhatsAppButton
                  topic={item.category}
                  source={`portfolio_mobile_${item.id}`}
                  variant="outline"
                  size="sm"
                />
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Fullscreen Accessible Lightbox */}
      <AnimatePresence>
        {activeLightboxItem && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={isUrdu ? activeLightboxItem.titleUr : activeLightboxItem.titleEn}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 bg-[#0A0A0A]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label={t.portfolio.closeLightbox}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 border border-[#FAF8F3]/30 text-[#FAF8F3] hover:border-[#D4B45C] hover:text-[#D4B45C] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full flex flex-col items-center"
            >
              <div className="relative w-full aspect-[16/10] bg-[#0A0A0A] border border-[#E5E2DA]/20 overflow-hidden">
                <ResilientImage
                  src={activeLightboxItem.image}
                  alt={isUrdu ? activeLightboxItem.imageAltUr : activeLightboxItem.imageAltEn}
                  objectPosition={activeLightboxItem.objectPosition || 'center'}
                  className="w-full h-full object-contain"
                  fallbackTitle={isUrdu ? activeLightboxItem.titleUr : activeLightboxItem.titleEn}
                />

                {filteredItems.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex(
                          (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
                        )
                      }
                      aria-label={t.portfolio.prevImage}
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#0A0A0A]/75 border border-[#FAF8F3]/25 text-[#FAF8F3] hover:border-[#D4B45C] hover:text-[#D4B45C] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                      }
                      aria-label={t.portfolio.nextImage}
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#0A0A0A]/75 border border-[#FAF8F3]/25 text-[#FAF8F3] hover:border-[#D4B45C] hover:text-[#D4B45C] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="w-full mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[#FAF8F3]">
                <div>
                  <span className="block text-[11px] uppercase tracking-[0.18em] text-[#D4B45C] mb-1">
                    {isUrdu ? activeLightboxItem.subtitleUr : activeLightboxItem.subtitleEn}
                    {' · '}
                    <span className="tabular-nums">
                      {lightboxIndex + 1} / {filteredItems.length}
                    </span>
                  </span>
                  <h3 className={`text-xl sm:text-2xl ${isUrdu ? 'font-urdu' : 'font-display'}`}>
                    {isUrdu ? activeLightboxItem.titleUr : activeLightboxItem.titleEn}
                  </h3>
                </div>
                <WhatsAppButton
                  topic={activeLightboxItem.category}
                  source={`lightbox_${activeLightboxItem.id}`}
                  variant="gold"
                  size="sm"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
