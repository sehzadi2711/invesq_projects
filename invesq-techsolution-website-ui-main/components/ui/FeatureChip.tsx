import React from 'react';

interface FeatureChipProps {
  children: React.ReactNode;
}

export const FeatureChip: React.FC<FeatureChipProps> = ({ children }) => (
  <span className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-[11px] font-medium leading-snug text-navy sm:text-xs">
    <svg
      className="h-3.5 w-3.5 shrink-0 text-navy/70"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.8}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.5 12.5l2.5 2.5 4.5-5" />
    </svg>
    {children}
  </span>
);
