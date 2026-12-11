import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { ArrowDown } from 'lucide-react';
import { BusinessConfig } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';
import { WhatsAppButton } from './WhatsAppButton';

const AMBIENT_PARTICLES = [
  { id: 1, left: '14%', top: '24%', size: 4, delay: 0 },
  { id: 2, left: '28%', top: '68%', size: 3, delay: 1.4 },
  { id: 3, left: '49%', top: '18%', size: 5, delay: 0.7 },
  { id: 4, left: '72%', top: '30%', size: 4, delay: 2.1 },
  { id: 5, left: '84%', top: '64%', size: 3, delay: 0.4 },
  { id: 6, left: '62%', top: '76%', size: 4, delay: 1.8 },
];

export const HeroSection: React.FC = () => {
  const { t, isUrdu } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [activeSlide, setActiveSlide] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkDesktop = () => setIsDesktop(window.innerWidth >= 1024);
    checkDesktop();
    window.addEventListener('resize', checkDesktop);
    return () => window.removeEventListener('resize', checkDesktop);
  }, []);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % BusinessConfig.heroSlides.length);
    }, 6500);
    return () => window.clearInterval(interval);
  }, []);

  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 700], [0, 110]);

  return (
    <section
      id="home"
      className="relative w-full min-h-[88vh] lg:min-h-[92vh] flex items-center justify-center overflow-hidden bg-[#0A0A0A] text-[#FAF8F3]"
    >
      {/* Crossfading Background Photography with Desktop Parallax */}
      <motion.div
        style={!prefersReducedMotion && isDesktop ? { y: parallaxY } : undefined}
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
      >
        {BusinessConfig.heroSlides.map((slide, index) => {
          const isActive = index === activeSlide;
          return (
            <motion.div
              key={slide.id}
              initial={false}
              animate={{
                opacity: isActive ? 1 : 0,
                scale: isActive && !prefersReducedMotion ? 1.04 : 1,
              }}
              transition={{
                opacity: { duration: 1.6, ease: 'easeInOut' },
                scale: { duration: 7.5, ease: 'easeOut' },
              }}
              className="absolute inset-0 w-full h-full"
            >
              <img
                src={slide.image}
                alt={isUrdu ? slide.altUr : slide.altEn}
                loading={index === 0 ? 'eager' : 'lazy'}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </motion.div>
          );
        })}

        {/* Measured Contrast Scrim */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/75 via-[#0A0A0A]/58 to-[#0A0A0A]/82" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(212, 180, 92, 0.14) 0%, rgba(10, 10, 10, 0.32) 60%, rgba(10, 10, 10, 0.65) 100%)',
          }}
        />
      </motion.div>

      {/* Subtle Ambient Gold Bokeh & Particles (Desktop + Reduced Motion Aware) */}
      {!prefersReducedMotion && (
        <div className="hidden md:block absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full bg-[#D4B45C]/10 blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full bg-[#B8963E]/10 blur-3xl" />
          {AMBIENT_PARTICLES.map((p) => (
            <motion.span
              key={p.id}
              style={{ left: p.left, top: p.top, width: p.size, height: p.size }}
              animate={{
                y: [-8, 8, -8],
                opacity: [0.25, 0.65, 0.25],
              }}
              transition={{
                duration: 5 + p.id * 0.6,
                repeat: Infinity,
                delay: p.delay,
                ease: 'easeInOut',
              }}
              className="absolute rounded-full bg-[#D4B45C]/65"
            />
          ))}
        </div>
      )}

      {/* Strictly Centered Hero Composition */}
      <div className="relative z-10 max-w-[920px] mx-auto px-5 sm:px-8 py-20 sm:py-24 flex flex-col items-center text-center">
        {/* Clean Unboxed Uppercase Labels */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className={`flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[#D4B45C] text-[11px] sm:text-xs tracking-[0.26em] uppercase mb-6 ${
            isUrdu ? 'font-urdu text-sm tracking-normal' : 'font-sans-luxury font-medium'
          }`}
        >
          <span>{t.hero.kicker[0]}</span>
          <span aria-hidden="true" className="text-[#D4B45C]/70">·</span>
          <span>{t.hero.kicker[1]}</span>
          <span aria-hidden="true" className="text-[#D4B45C]/70">·</span>
          <span>{t.hero.kicker[2]}</span>
        </motion.div>

        {/* Centered Editorial Headline */}
        <motion.h1
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.1 }}
          className={`text-balance text-[#FAF8F3] font-normal tracking-tight max-w-[820px] ${
            isUrdu
              ? 'font-urdu text-3xl sm:text-5xl lg:text-[54px] leading-[1.6]'
              : 'font-display text-[36px] sm:text-[52px] lg:text-[64px] leading-[1.08]'
          }`}
        >
          {t.hero.headlineBefore}
          <span className="italic text-[#D4B45C] font-normal">{t.hero.headlineAccent}</span>
        </motion.h1>

        {/* Gold Hairline Ornament */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scaleX: 0.4 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-20 h-[1px] bg-[#D4B45C]/70 my-6"
          aria-hidden="true"
        />

        {/* Centered Supporting Text */}
        <motion.p
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25 }}
          className={`max-w-[650px] text-[#FAF8F3]/90 text-sm sm:text-base lg:text-[17px] leading-[1.75] ${
            isUrdu ? 'urdu-prose' : 'font-sans-luxury font-light'
          }`}
        >
          {t.hero.subtitle}
        </motion.p>

        {/* Centered Urdu Accent */}
        <motion.p
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.32 }}
          dir="rtl"
          lang="ur"
          className="mt-5 font-urdu text-lg sm:text-xl lg:text-2xl text-[#D4B45C]"
        >
          {t.hero.urduAccent}
        </motion.p>

        {/* Centered Dual CTAs */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-5 w-full sm:w-auto"
        >
          <a
            href="#services"
            className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 text-[12px] sm:text-[13px] tracking-[0.15em] uppercase font-medium border border-[#FAF8F3]/75 text-[#FAF8F3] hover:border-[#D4B45C] hover:text-[#D4B45C] transition-colors duration-200 whitespace-nowrap min-h-[44px]"
          >
            {t.hero.exploreCta}
          </a>
          <WhatsAppButton
            source="hero_cta"
            variant="gold"
            size="lg"
            className="w-full sm:w-auto min-h-[44px]"
          />
        </motion.div>

        {/* Slide Indicators */}
        <div
          className="mt-10 flex items-center justify-center gap-2.5"
          role="tablist"
          aria-label="Hero showcase slides"
        >
          {BusinessConfig.heroSlides.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={idx === activeSlide}
              aria-label={`Slide ${idx + 1}`}
              onClick={() => setActiveSlide(idx)}
              className={`h-[2px] transition-all duration-300 cursor-pointer ${
                idx === activeSlide
                  ? 'w-8 bg-[#D4B45C]'
                  : 'w-4 bg-[#FAF8F3]/40 hover:bg-[#FAF8F3]/75'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#about"
        aria-label={t.hero.scrollDown}
        className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 text-[#FAF8F3]/75 hover:text-[#D4B45C] transition-colors"
      >
        <span className="text-[10px] tracking-[0.22em] uppercase hidden sm:block">
          {t.hero.scrollDown}
        </span>
        <motion.span
          animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="w-4 h-4" />
        </motion.span>
      </a>
    </section>
  );
};
