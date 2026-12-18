import React, {useState} from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
  label?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  imgClassName = 'object-cover object-center',
  loading = 'lazy',
  label,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`relative overflow-hidden bg-[#0B1B2B] text-[#C4CBD3] flex flex-col items-center justify-center p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          viewBox="0 0 120 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-20 h-14 mb-3 opacity-45"
          aria-hidden="true"
        >
          <rect x="4" y="4" width="112" height="72" stroke="currentColor" strokeWidth="1" />
          <path d="M4 60L38 30L64 52L86 34L116 60" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="88" cy="20" r="5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
        <span className="font-display text-xs uppercase tracking-[0.18em] text-[#C4CBD3]">
          {label || 'KAVENRIDGE Engineering Visual'}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#0B1B2B] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`w-full h-full ${imgClassName}`}
      />
    </div>
  );
};
