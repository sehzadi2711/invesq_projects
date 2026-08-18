'use client';

import React from 'react';
import { FaqItem as FaqItemData } from '@/lib/types';

interface FaqItemProps {
  item: FaqItemData;
  isOpen: boolean;
  onToggle: () => void;
}

export const FaqItem: React.FC<FaqItemProps> = ({ item, isOpen, onToggle }) => {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white transition-shadow duration-300 hover:shadow-sm">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-start justify-between gap-4 px-5 py-5 text-left sm:px-6 sm:py-6 md:px-8"
      >
        <span className="pr-2 text-[15px] font-semibold leading-snug text-navy sm:text-base">
          {item.question}
        </span>
        <span
          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center text-xl font-light leading-none text-navy transition-transform duration-300 ${
            isOpen ? 'rotate-45' : ''
          }`}
          aria-hidden="true"
        >
          +
        </span>
      </button>

      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${
          isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <p className="px-5 pb-5 text-[14px] leading-relaxed text-slate-500 sm:px-6 sm:pb-6 sm:text-[15px] md:px-8">
            {item.answer}
          </p>
        </div>
      </div>
    </div>
  );
};
