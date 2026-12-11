import React from 'react';
import { BusinessConfig } from '../config/businessConfig';

interface EventicsLogoProps {
  variant?: 'dark' | 'light';
  showTagline?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const EventicsLogo: React.FC<EventicsLogoProps> = ({
  variant = 'dark',
  showTagline = false,
  size = 'md',
  className = '',
}) => {
  const isLight = variant === 'light';
  const textColor = isLight ? 'text-[#FAF8F3]' : 'text-[#0A0A0A]';
  const accentColor = isLight ? '#D4B45C' : '#B8963E';

  const iconSizes = {
    sm: 'w-6 h-6',
    md: 'w-7 h-7',
    lg: 'w-10 h-10',
  };

  const wordmarkSizes = {
    sm: 'text-xl tracking-[0.14em]',
    md: 'text-2xl tracking-[0.16em]',
    lg: 'text-3xl sm:text-4xl tracking-[0.2em]',
  };

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`} dir="ltr">
      {/* Minimal antique-gold event arch & botanical diamond symbol */}
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconSizes[size]} shrink-0`}
        aria-hidden="true"
      >
        <path
          d="M8 34V18C8 11.3726 13.3726 6 20 6C26.6274 6 32 11.3726 32 18V34"
          stroke={accentColor}
          strokeWidth="1.25"
        />
        <path
          d="M12.5 34V18.5C12.5 14.3579 15.8579 11 20 11C24.1421 11 27.5 14.3579 27.5 18.5V34"
          stroke={accentColor}
          strokeWidth="0.9"
          strokeOpacity="0.7"
        />
        <path
          d="M20 15.5L22.5 20L20 24.5L17.5 20L20 15.5Z"
          stroke={accentColor}
          strokeWidth="1.1"
        />
        <line x1="5" y1="34" x2="35" y2="34" stroke={accentColor} strokeWidth="1.1" />
      </svg>

      <span className="inline-flex flex-col">
        <span
          className={`font-display font-medium uppercase whitespace-nowrap shrink-0 leading-none ${wordmarkSizes[size]} ${textColor}`}
        >
          {BusinessConfig.businessName}
        </span>
        {showTagline && (
          <span
            className={`mt-1.5 text-[9px] sm:text-[10px] tracking-[0.28em] uppercase font-sans-luxury whitespace-nowrap ${
              isLight ? 'text-[#D4B45C]' : 'text-[#6B6B6B]'
            }`}
          >
            {BusinessConfig.businessTagline}
          </span>
        )}
      </span>
    </span>
  );
};
