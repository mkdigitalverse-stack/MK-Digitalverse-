import React, { useId } from 'react';

interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<BrandMarkProps['size']>, string> = {
  sm: 'w-9 h-9',
  md: 'w-10 h-10',
  lg: 'w-12 h-12',
};

/**
 * Shared MK Digitalverse vector monogram matching /favicon.svg and mobile icons.
 */
export const BrandMark: React.FC<BrandMarkProps> = ({ size = 'md', className = '' }) => {
  const uid = useId().replace(/:/g, '');
  const bgId = `mk-bg-${uid}`;
  const goldId = `mk-gold-${uid}`;
  const borderId = `mk-border-${uid}`;

  return (
    <svg
      viewBox="0 0 512 512"
      aria-hidden="true"
      className={`${SIZE_CLASSES[size]} shrink-0 drop-shadow-[0_6px_16px_rgba(0,0,0,0.45)] transition-transform duration-300 ease-out ${className}`}
    >
      <defs>
        <linearGradient id={bgId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0E2240" />
          <stop offset="55%" stopColor="#0A192F" />
          <stop offset="100%" stopColor="#050B18" />
        </linearGradient>
        <linearGradient id={goldId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F2D88B" />
          <stop offset="48%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#B88E3F" />
        </linearGradient>
        <linearGradient id={borderId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E5C158" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#C5A059" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.9" />
        </linearGradient>
      </defs>

      <rect x="12" y="12" width="488" height="488" rx="108" ry="108" fill={`url(#${bgId})`} />
      <rect
        x="24"
        y="24"
        width="464"
        height="464"
        rx="96"
        ry="96"
        fill="none"
        stroke={`url(#${borderId})`}
        strokeWidth="12"
      />
      <rect
        x="48"
        y="48"
        width="416"
        height="416"
        rx="74"
        ry="74"
        fill="none"
        stroke="#C5A059"
        strokeOpacity="0.22"
        strokeWidth="3"
      />
      <path
        fill={`url(#${goldId})`}
        d="M84 342V166h42l40 84 40-84h42v176h-36V230l-35 72h-22l-35-72v112H84z"
      />
      <path
        fill={`url(#${goldId})`}
        d="M274 166h38v78l64-78h48l-68 82 72 94h-49l-51-68-16 19v49h-38V166z"
      />
      <rect
        x="84"
        y="368"
        width="344"
        height="9"
        rx="4.5"
        fill={`url(#${goldId})`}
        fillOpacity="0.86"
      />
    </svg>
  );
};
