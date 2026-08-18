import React from 'react';
import { ProcessStep } from '@/lib/types';

interface ProcessDetailCardProps {
  step: ProcessStep;
}

export const ProcessDetailCard: React.FC<ProcessDetailCardProps> = ({ step }) => {
  return (
    <article className="group flex h-full flex-col rounded-2xl bg-white p-5 shadow-[0_8px_30px_rgba(0,0,0,0.12)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(0,0,0,0.18)] sm:p-6">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-sm font-semibold text-[#219AD6]">{step.number}</span>
        <span className="h-2 w-2 rounded-full bg-[#219AD6]" aria-hidden="true" />
      </div>

      <h3 className="mb-2.5 text-base font-semibold text-navy sm:text-[17px]">{step.title}</h3>

      <p className="text-[13px] leading-relaxed text-slate-500 sm:text-sm">{step.description}</p>
    </article>
  );
};
