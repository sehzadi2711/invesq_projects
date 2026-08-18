import React from 'react';
import { DifferenceIcon } from '@/lib/about/types';

interface DifferenceIconGlyphProps {
  icon: DifferenceIcon;
  className?: string;
}

export const DifferenceIconGlyph: React.FC<DifferenceIconGlyphProps> = ({
  icon,
  className = 'h-5 w-5',
}) => {
  const common = {
    className,
    fill: 'none',
    viewBox: '0 0 24 24',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    'aria-hidden': true as const,
  };

  switch (icon) {
    case 'person':
      return (
        <svg {...common}>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.5 20.25a8.25 8.25 0 0115 0"
          />
        </svg>
      );
    case 'shield':
      return (
        <svg {...common}>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 3l7.5 3v5.25c0 4.556-3.004 8.59-7.5 9.75-4.496-1.16-7.5-5.194-7.5-9.75V6L12 3z"
          />
        </svg>
      );
    case 'globe':
      return (
        <svg {...common}>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 21a9 9 0 100-18 9 9 0 000 18z"
          />
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.6 9h16.8M3.6 15h16.8" />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 3c2.5 2.7 3.75 5.7 3.75 9S14.5 18.3 12 21c-2.5-2.7-3.75-5.7-3.75-9S9.5 5.7 12 3z"
          />
        </svg>
      );
    case 'layers':
      return (
        <svg {...common}>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 3l8.5 4.5L12 12 3.5 7.5 12 3zM3.5 12L12 16.5 20.5 12M3.5 16.5L12 21l8.5-4.5"
          />
        </svg>
      );
    default:
      return null;
  }
};
