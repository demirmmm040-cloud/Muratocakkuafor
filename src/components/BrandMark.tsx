import React from 'react';

interface BrandMarkProps {
  className?: string;
}

/**
 * Gerçek salon tabelasında yer alan siyah-altın oval tarak ve makas ambleminden
 * esinlenen marka mührü.
 */
export const BrandMark: React.FC<BrandMarkProps> = ({className = 'w-11 h-7'}) => {
  return (
    <svg
      viewBox="0 0 88 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <ellipse
        cx="44"
        cy="26"
        rx="41"
        ry="23"
        fill="#14110F"
        stroke="#C99A3B"
        strokeWidth="2.4"
      />
      <ellipse
        cx="44"
        cy="26"
        rx="37"
        ry="19.5"
        stroke="#C99A3B"
        strokeOpacity="0.45"
        strokeWidth="0.9"
      />
      {/* Tarak motifi */}
      <path
        d="M21 17.5C28 15.8 36 15.6 43 16.4L42.7 19.6L40.3 19.4L40.1 17.3M38.1 17.1L37.9 19.2M35.7 17L35.5 19.1M33.3 17L33.1 19.1M30.9 17.1L30.7 19.2M28.5 17.3L28.3 19.4M26.1 17.6L25.9 19.7M23.7 18L23.5 20.1"
        stroke="#FAF6EE"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Makas ve kıvrım motifi */}
      <path
        d="M22 25.5L52 29.8M23 31.2L51.5 22.8"
        stroke="#FAF6EE"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <circle cx="56" cy="22.3" r="3.6" stroke="#FAF6EE" strokeWidth="1.6" />
      <circle cx="56.5" cy="30.8" r="3.6" stroke="#FAF6EE" strokeWidth="1.6" />
      <path
        d="M59.5 20.5C63.5 16.5 69.5 18 68.8 22.6C68.2 26.2 63.8 26.8 62.6 24.5"
        stroke="#C99A3B"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
};
