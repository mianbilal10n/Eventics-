import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export const MarqueeSection: React.FC = () => {
  const { t, isUrdu } = useLanguage();
  const items = t.marquee;

  const renderTrack = (prefix: string) =>
    items.map((word, idx) => {
      const isOutlined = idx % 2 === 1;
      return (
        <span key={`${prefix}-${word}-${idx}`} className="inline-flex items-center">
          <span
            className={`px-6 sm:px-9 whitespace-nowrap select-none ${
              isUrdu
                ? `font-urdu text-2xl sm:text-3xl ${isOutlined ? 'text-[#B8963E]' : 'text-[#0A0A0A]'}`
                : `font-display text-3xl sm:text-4xl lg:text-[44px] tracking-[0.1em] uppercase ${
                    isOutlined ? 'outlined-serif' : 'text-[#0A0A0A]'
                  }`
            }`}
          >
            {word}
          </span>
          <span
            aria-hidden="true"
            className="text-[#B8963E] text-lg select-none"
          >
            ·
          </span>
        </span>
      );
    });

  return (
    <section
      aria-label="Occasions we style"
      className="w-full bg-[#FAF8F3] border-y border-[#E5E2DA] py-5 sm:py-7 overflow-hidden marquee-wrapper"
    >
      <div className="animate-marquee items-center">
        <div className="flex items-center">{renderTrack('track-a')}</div>
        <div className="flex items-center" aria-hidden="true">
          {renderTrack('track-b')}
        </div>
      </div>
    </section>
  );
};
