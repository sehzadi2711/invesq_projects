import React from 'react';
import { ProcessStep } from '@/lib/types';

interface ProcessStepIconProps {
  icon: ProcessStep['icon'];
  number: string;
}

export const ProcessStepIcon: React.FC<ProcessStepIconProps> = ({ icon, number }) => {
  if (icon === 'number') {
    return (
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-300 text-[11px] font-semibold text-slate-600">
        {number}
      </span>
    );
  }

  if (icon === 'handshake') {
    return (
      <span className="flex h-9 w-9 shrink-0 items-center justify-center text-slate-600" aria-hidden="true">
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M7 13l3 3 7-7M8.5 16.5L6 19a2.5 2.5 0 01-3.5-3.5L5 15m14-1l2.5 2.5a2.5 2.5 0 01-3.5 3.5L16 18"
          />
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 11l2-2a2 2 0 012.8 0l.7.7" />
        </svg>
      </span>
    );
  }

  if (icon === 'clipboard') {
    return (
      <span className="flex h-9 w-9 shrink-0 items-center justify-center text-slate-600" aria-hidden="true">
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 5h6M9 3h6a1 1 0 011 1v1H8V4a1 1 0 011-1z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M8 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-1"
          />
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6M9 16h4" />
        </svg>
      </span>
    );
  }

  return (
    <span className="flex h-9 w-9 shrink-0 items-center justify-center text-slate-600" aria-hidden="true">
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 19V5M4 19h16" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 15l3-4 3 2 4-6" />
      </svg>
    </span>
  );
};
