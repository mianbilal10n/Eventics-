import React from 'react';
import { Check } from 'lucide-react';
import { BusinessConfig } from '../config/businessConfig';
import { useLanguage } from '../context/LanguageContext';
import { WhatsAppButton } from './WhatsAppButton';

/**
 * Event Packages Section (Section 12).
 * Hidden automatically until `BusinessConfig.packagesConfig.isConfirmed` is set to true by the owner.
 */
export const PackagesSection: React.FC = () => {
  const { isUrdu } = useLanguage();
  const { isConfirmed, packages } = BusinessConfig.packagesConfig;

  if (!isConfirmed || packages.length === 0) {
    return null;
  }

  return (
    <section id="packages" className="w-full bg-[#F6F4EF] py-20 lg:py-28 border-b border-[#E5E2DA]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="text-center max-w-[680px] mx-auto mb-14">
          <span className="block text-[#B8963E] text-xs tracking-[0.22em] uppercase mb-3 font-medium">
            {isUrdu ? 'خصوصی پیکجز' : 'Curated Offerings'}
          </span>
          <h2
            className={`text-[#0A0A0A] ${
              isUrdu
                ? 'urdu-heading text-3xl sm:text-4xl'
                : 'font-display text-3xl sm:text-4xl lg:text-[46px] leading-[1.12] font-normal'
            }`}
          >
            {isUrdu ? 'ایونٹ پیکجز' : 'Event Packages'}
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {packages.map((pkg, idx) => {
            const isHighlighted = idx === 1;
            const name = isUrdu ? pkg.nameUr : pkg.nameEn;
            const desc = isUrdu ? pkg.descriptionUr : pkg.descriptionEn;
            const inclusions = isUrdu ? pkg.inclusionsUr : pkg.inclusionsEn;

            return (
              <div
                key={pkg.id}
                className={`p-8 sm:p-10 border flex flex-col justify-between ${
                  isHighlighted
                    ? 'bg-[#0A0A0A] text-[#FAF8F3] border-[#B8963E]'
                    : 'bg-[#FFFFFF] text-[#0A0A0A] border-[#E5E2DA]'
                }`}
              >
                <div>
                  <span className="block text-[11px] tracking-[0.2em] uppercase text-[#B8963E] mb-3 tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3
                    className={`mb-3 ${
                      isUrdu ? 'urdu-heading text-2xl' : 'font-display text-3xl font-normal'
                    }`}
                  >
                    {name}
                  </h3>
                  <p
                    className={`text-sm leading-relaxed mb-6 ${
                      isHighlighted ? 'text-[#FAF8F3]/80' : 'text-[#6B6B6B]'
                    } ${isUrdu ? 'urdu-prose' : ''}`}
                  >
                    {desc}
                  </p>
                  <ul className="space-y-3 pt-6 border-t border-[#E5E2DA]/30 mb-8">
                    {inclusions.map((inc) => (
                      <li key={inc} className="flex items-start gap-2.5 text-sm">
                        <Check className="w-4 h-4 text-[#B8963E] shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <WhatsAppButton
                  topic={pkg.nameEn}
                  source={`package_${pkg.id}`}
                  variant={isHighlighted ? 'gold' : 'dark'}
                  size="md"
                  className="w-full"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
