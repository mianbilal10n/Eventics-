import React from 'react';
import { Instagram } from 'lucide-react';
import { BusinessConfig, EVENTICS_IMAGES } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';
import { ResilientImage } from './ResilientImage';

/**
 * Instagram Showcase Section (Section 15).
 * Hidden automatically when no Instagram account is configured in `BusinessConfig`.
 */
export const InstagramSection: React.FC = () => {
  const { isUrdu } = useLanguage();

  if (!BusinessConfig.instagramUrl || !BusinessConfig.instagramHandle) {
    return null;
  }

  const tiles = [
    EVENTICS_IMAGES.heroWeddingStage,
    EVENTICS_IMAGES.mehndiCelebration,
    EVENTICS_IMAGES.nikkahPavilion,
    EVENTICS_IMAGES.decoratedVenueAfter,
  ];

  return (
    <section
      id="instagram"
      className="w-full bg-[#FAF8F3] py-20 lg:py-24 border-b border-[#E5E2DA]"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <span className="block text-[#B8963E] text-xs tracking-[0.22em] uppercase mb-2">
              {BusinessConfig.instagramHandle}
            </span>
            <h2
              className={`text-[#0A0A0A] ${
                isUrdu
                  ? 'urdu-heading text-3xl'
                  : 'font-display text-3xl sm:text-4xl font-normal'
              }`}
            >
              {isUrdu ? 'انسٹاگرام پر ہمارے ساتھ جڑیں' : 'Follow Our Visual Stories'}
            </h2>
          </div>

          <a
            href={BusinessConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-3 text-xs tracking-[0.14em] uppercase font-medium bg-[#0A0A0A] text-[#FAF8F3] hover:bg-[#B8963E] transition-colors whitespace-nowrap"
          >
            <Instagram className="w-4 h-4" />
            <span>{isUrdu ? 'انسٹاگرام پر فالو کریں' : 'Follow on Instagram'}</span>
          </a>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {tiles.map((img, i) => (
            <a
              key={i}
              href={BusinessConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group aspect-square overflow-hidden border border-[#E5E2DA] bg-[#FFFFFF]"
            >
              <ResilientImage
                src={img}
                alt={`Eventics Instagram visual ${i + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                fallbackTitle="Eventics"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
