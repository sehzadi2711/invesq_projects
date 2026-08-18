import React from 'react';

interface ArrowRightProps {
  className?: string;
}

export const ArrowRight: React.FC<ArrowRightProps> = ({ className = 'h-4 w-4' }) => (
  <svg
    className={className}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={1.8}
    aria-hidden="true"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 12h15m0 0l-5.5-5.5M19 12l-5.5 5.5" />
  </svg>
);
