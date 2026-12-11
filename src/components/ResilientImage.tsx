import React, { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  loading?: 'lazy' | 'eager';
  fallbackTitle?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  objectPosition = 'center',
  loading = 'lazy',
  fallbackTitle = 'Eventics',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F6F4EF] via-[#FAF8F3] to-[#EFECE3] border border-[#E5E2DA] text-center p-6 ${className}`}
      >
        <svg
          viewBox="0 0 40 40"
          fill="none"
          className="w-8 h-8 mb-3 text-[#B8963E]"
          aria-hidden="true"
        >
          <path
            d="M8 34V18C8 11.3726 13.3726 6 20 6C26.6274 6 32 11.3726 32 18V34"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path d="M20 15L22.5 20L20 25L17.5 20L20 15Z" stroke="currentColor" strokeWidth="1" />
        </svg>
        <span className="font-display text-lg text-[#0A0A0A]">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      style={{ objectPosition }}
      className={className}
    />
  );
};
