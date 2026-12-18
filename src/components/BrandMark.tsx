import React from 'react';

interface BrandMarkProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showSubword?: boolean;
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  className = '',
  size = 'md',
  showSubword = false,
}) => {
  const emblemSizes = {
    sm: 'w-7 h-7',
    md: 'w-8 h-8',
    lg: 'w-10 h-10',
  };

  const titleSizes = {
    sm: 'text-sm tracking-[0.16em]',
    md: 'text-base tracking-[0.18em]',
    lg: 'text-lg tracking-[0.2em]',
  };

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${emblemSizes[size]} shrink-0`}
        aria-hidden="true"
      >
        <rect
          x="1.5"
          y="1.5"
          width="37"
          height="37"
          stroke="currentColor"
          strokeWidth="1.5"
          className="text-[#0B1B2B]/30 dark:text-[#C4CBD3]/35"
        />
        <path
          d="M11 9V31"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="square"
          className="text-[#0B1B2B] dark:text-white"
        />
        <path
          d="M28 9L15.5 20L28.5 31"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="square"
          strokeLinejoin="miter"
          className="text-[#0B1B2B] dark:text-white"
        />
        <path
          d="M22 9H31V13"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="square"
          className="text-[#525F6E] dark:text-[#8995A3]"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-semibold uppercase whitespace-nowrap shrink-0 text-[#0B1B2B] dark:text-white ${titleSizes[size]}`}
        >
          KAVENRIDGE
        </span>
        {showSubword && (
          <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#525F6E] dark:text-[#8995A3] mt-1 whitespace-nowrap">
            Group of Industries
          </span>
        )}
      </span>
    </span>
  );
};
