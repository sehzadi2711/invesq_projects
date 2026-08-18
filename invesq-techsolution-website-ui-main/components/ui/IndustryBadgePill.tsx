import React from 'react';
import { IndustryBadge } from '@/lib/types';

interface IndustryBadgePillProps {
  badge: IndustryBadge;
}

const positionClasses: Record<IndustryBadge['position'], string> = {
  'top-left':
    'top-[12%] left-[10%] sm:top-[14%] sm:left-[12%] md:top-[16%] md:left-[14%] lg:left-[16%]',
  'top-right':
    'top-[12%] right-[12%] sm:top-[14%] sm:right-[14%] md:top-[16%] md:right-[16%] lg:right-[18%]',
  'bottom-left':
    'bottom-[12%] left-[10%] sm:bottom-[14%] sm:left-[12%] md:bottom-[16%] md:left-[14%] lg:left-[16%]',
  'bottom-right':
    'bottom-[12%] right-[12%] sm:bottom-[14%] sm:right-[14%] md:bottom-[16%] md:right-[16%] lg:right-[18%]',
};

const colorClasses: Record<string, string> = {
  manufacturing: 'bg-[#C4538E] border-[#E8A0C4]',
  retail: 'bg-[#3B6FDB] border-[#9BB6F0]',
  healthcare: 'bg-[#D4A017] border-[#F0D78A]',
  professional: 'bg-[#2BBF55] border-[#8FE3A8]',
};

export const IndustryBadgePill: React.FC<IndustryBadgePillProps> = ({ badge }) => {
  return (
    <span
      className={`absolute z-10 inline-flex max-w-[46%] items-center justify-center rounded-full border text-center font-medium leading-tight text-white shadow-md border-white/80 px-1.5 py-0.5 text-[7px] sm:max-w-none sm:border-2 sm:px-3.5 sm:py-1.5 sm:text-[11px] md:px-5 md:py-2 md:text-xs lg:text-[13px] ${positionClasses[badge.position]} ${colorClasses[badge.id] ?? 'bg-navy border-slate-400'}`}
    >
      {badge.label}
    </span>
  );
};
