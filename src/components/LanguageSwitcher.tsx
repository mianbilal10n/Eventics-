import React from 'react';
import { useLanguage } from '../context/LanguageContext';

interface LanguageSwitcherProps {
  className?: string;
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({ className = '' }) => {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language selection"
      className={`inline-flex items-center border border-[#E5E2DA] bg-[#FAF8F3] shrink-0 ${className}`}
    >
      <button
        type="button"
        onClick={() => setLang('en')}
        aria-pressed={lang === 'en'}
        className={`px-2.5 py-1.5 text-[11px] font-medium tracking-[0.12em] uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
          lang === 'en'
            ? 'bg-[#0A0A0A] text-[#FAF8F3]'
            : 'text-[#6B6B6B] hover:text-[#0A0A0A]'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLang('ur')}
        aria-pressed={lang === 'ur'}
        className={`px-2.5 py-1.5 text-xs font-urdu leading-none transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
          lang === 'ur'
            ? 'bg-[#0A0A0A] text-[#FAF8F3]'
            : 'text-[#6B6B6B] hover:text-[#0A0A0A]'
        }`}
      >
        اردو
      </button>
    </div>
  );
};
