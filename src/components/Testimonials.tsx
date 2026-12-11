import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { BusinessConfig } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';

/**
 * Client Testimonials Carousel (Section 13).
 * Hidden automatically until genuine testimonials are supplied in `BusinessConfig.testimonialsConfig`.
 */
export const Testimonials: React.FC = () => {
  const { isUrdu } = useLanguage();
  const { isConfirmed, items } = BusinessConfig.testimonialsConfig;
  const [activeIndex, setActiveIndex] = useState(0);

  if (!isConfirmed || items.length === 0) {
    return null;
  }

  const current = items[activeIndex];
  const prev = () => setActiveIndex((i) => (i - 1 + items.length) % items.length);
  const next = () => setActiveIndex((i) => (i + 1) % items.length);

  return (
    <section
      id="testimonials"
      className="w-full bg-[#FAF8F3] py-20 lg:py-28 border-b border-[#E5E2DA]"
    >
      <div className="max-w-[900px] mx-auto px-4 sm:px-6 text-center">
        <span className="block text-[#B8963E] text-xs tracking-[0.22em] uppercase mb-3">
          {isUrdu ? 'کلائنٹس کی رائے' : 'Client Words'}
        </span>
        <h2
          className={`text-[#0A0A0A] mb-10 ${
            isUrdu
              ? 'urdu-heading text-3xl sm:text-4xl'
              : 'font-display text-3xl sm:text-4xl font-normal'
          }`}
        >
          {isUrdu ? 'کلائنٹس کے تاثرات' : 'Words From Our Clients'}
        </h2>

        <div className="bg-[#FFFFFF] border border-[#E5E2DA] p-8 sm:p-12">
          <div className="flex items-center justify-center gap-1 mb-5 text-[#B8963E]">
            {Array.from({ length: Math.min(5, Math.max(1, current.rating)) }).map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-current" />
            ))}
          </div>

          <blockquote
            className={`text-lg sm:text-xl text-[#0A0A0A] leading-relaxed mb-6 ${
              isUrdu ? 'urdu-prose' : 'font-editorial italic'
            }`}
          >
            “{isUrdu ? current.reviewUr : current.reviewEn}”
          </blockquote>

          <div className="text-sm text-[#0A0A0A] font-medium">{current.customerName}</div>
          <div className="text-xs text-[#6B6B6B] mt-1">
            {isUrdu ? current.eventTypeUr : current.eventTypeEn}
          </div>

          {items.length > 1 && (
            <div className="mt-8 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="w-10 h-10 border border-[#E5E2DA] flex items-center justify-center hover:border-[#B8963E] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="w-10 h-10 border border-[#E5E2DA] flex items-center justify-center hover:border-[#B8963E] cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
