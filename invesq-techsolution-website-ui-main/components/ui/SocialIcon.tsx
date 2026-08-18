import React from 'react';
import { AboutSocialLink } from '@/lib/about/types';

interface SocialIconProps {
  network: AboutSocialLink['network'];
  className?: string;
}

export const SocialIcon: React.FC<SocialIconProps> = ({
  network,
  className = 'h-4 w-4',
}) => {
  const common = {
    className,
    fill: 'none',
    viewBox: '0 0 24 24',
    stroke: 'currentColor',
    strokeWidth: 1.6,
    'aria-hidden': true as const,
  };

  switch (network) {
    case 'facebook':
      return (
        <svg {...common}>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M14 9h2.5V6.5H14c-1.7 0-3 1.3-3 3V12H9v2.5h2V20h2.5v-5.5H16L16.5 12H13.5v-1.5c0-.6.4-1 1-1z"
          />
        </svg>
      );
    case 'linkedin':
      return (
        <svg {...common}>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M6.5 9.5v8M6.5 6.5v.01M10.5 17.5v-5a2.5 2.5 0 015 0v5M10.5 10v7.5"
          />
          <rect x="3.5" y="3.5" width="17" height="17" rx="2.5" />
        </svg>
      );
    case 'twitter':
      return (
        <svg {...common}>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M7 17.5L17 6.5M8.5 6.5H10l5.5 11H14L8.5 6.5zM14 6.5h1.5L10 17.5H8.5L14 6.5z"
          />
        </svg>
      );
    case 'instagram':
      return (
        <svg {...common}>
          <rect x="4" y="4" width="16" height="16" rx="4" />
          <circle cx="12" cy="12" r="3.5" />
          <circle cx="16.5" cy="7.5" r="0.8" fill="currentColor" stroke="none" />
        </svg>
      );
    default:
      return null;
  }
};
