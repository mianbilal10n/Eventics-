import React, { useCallback, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { EVENTICS_IMAGES } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';
import { ResilientImage } from './ResilientImage';

export const BeforeAfterSlider: React.FC = () => {
  const { t, isUrdu } = useLanguage();
  const [position, setPosition] = useState(52);
  const [dragging, setDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const updatePosition = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, raw));
    setPosition(Math.round(clamped * 10) / 10);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    updatePosition(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updatePosition(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragging) {
      e.currentTarget.releasePointerCapture(e.pointerId);
      setDragging(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((p) => Math.max(4, p - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((p) => Math.min(96, p + 4));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setPosition(10);
    } else if (e.key === 'End') {
      e.preventDefault();
      setPosition(90);
    }
  };

  return (
    <section
      id="transformation"
      className="w-full bg-[#FAF8F3] py-20 lg:py-28 border-b border-[#E5E2DA]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Centered Header */}
        <div className="text-center max-w-[720px] mx-auto mb-12">
          <span
            className={`block text-[#B8963E] text-xs tracking-[0.22em] uppercase mb-3 ${
              isUrdu ? 'font-urdu text-sm tracking-normal' : 'font-sans-luxury font-medium'
            }`}
          >
            {t.beforeAfter.eyebrow}
          </span>
          <h2
            className={`text-balance text-[#0A0A0A] mb-4 ${
              isUrdu
                ? 'urdu-heading text-3xl sm:text-4xl'
                : 'font-display text-3xl sm:text-4xl lg:text-[46px] leading-[1.12] font-normal'
            }`}
          >
            {t.beforeAfter.heading}
          </h2>
          <p
            className={`text-[#6B6B6B] text-[15px] sm:text-base leading-relaxed ${
              isUrdu ? 'urdu-prose' : 'font-sans-luxury'
            }`}
          >
            {t.beforeAfter.subtitle}
          </p>
        </div>

        {/* Interactive Comparison Frame (LTR coordinates for intuitive slider mechanics) */}
        <div dir="ltr" className="bg-[#FFFFFF] border border-[#E5E2DA] p-2.5 sm:p-3.5">
          <div
            ref={containerRef}
            role="slider"
            tabIndex={0}
            aria-label={t.beforeAfter.heading}
            aria-valuemin={4}
            aria-valuemax={96}
            aria-valuenow={Math.round(position)}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onKeyDown={handleKeyDown}
            className="relative w-full aspect-[4/3] sm:aspect-[16/10] overflow-hidden select-none touch-none cursor-ew-resize bg-[#F6F4EF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8963E]"
          >
            {/* Right / Base Layer: Decorated Celebration Venue (After) */}
            <ResilientImage
              src={EVENTICS_IMAGES.decoratedVenueAfter}
              alt={t.beforeAfter.afterLabel}
              className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
              fallbackTitle={t.beforeAfter.afterLabel}
            />

            {/* Left / Clipped Layer: Empty Venue (Before) */}
            <div
              className="absolute inset-0 overflow-hidden pointer-events-none"
              style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            >
              <ResilientImage
                src={EVENTICS_IMAGES.emptyVenueBefore}
                alt={t.beforeAfter.beforeLabel}
                className="w-full h-full object-cover object-center"
                fallbackTitle={t.beforeAfter.beforeLabel}
              />
            </div>

            {/* Clean Corner Labels */}
            <span className="absolute top-3 left-3 sm:top-5 sm:left-5 z-10 bg-[#0A0A0A]/80 text-[#FAF8F3] px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] pointer-events-none">
              {t.beforeAfter.beforeLabel}
            </span>
            <span className="absolute top-3 right-3 sm:top-5 sm:right-5 z-10 bg-[#0A0A0A]/80 text-[#D4B45C] px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] pointer-events-none">
              {t.beforeAfter.afterLabel}
            </span>

            {/* Vertical Divider & Handle */}
            <div
              className="absolute top-0 bottom-0 z-20 w-[2px] bg-[#D4B45C] pointer-events-none"
              style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#0A0A0A] border-2 border-[#D4B45C] text-[#FAF8F3] flex items-center justify-center shadow-lg">
                <MoveHorizontal className="w-5 h-5" />
              </div>
            </div>
          </div>

          <div className="pt-3 px-1 flex items-center justify-between text-xs text-[#6B6B6B]">
            <span>{t.beforeAfter.dragHint}</span>
            <span className="tabular-nums">{Math.round(position)}%</span>
          </div>
        </div>
      </div>
    </section>
  );
};
