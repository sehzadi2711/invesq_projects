import React from 'react';
import Link from 'next/link';
import { ArrowRight } from '@/components/ui/ArrowRight';
import { CaseStudy } from '@/lib/services/types';

interface CaseStudyCardProps {
  caseStudy: CaseStudy;
}

export const CaseStudyCard: React.FC<CaseStudyCardProps> = ({ caseStudy }) => (
  <article className="flex h-full flex-col rounded-2xl bg-[#F6F7F9] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-7">
    <span className="inline-flex w-fit rounded-full bg-white px-3 py-1.5 text-[11px] font-medium text-navy">
      {caseStudy.category}
    </span>

    <h3 className="mt-5 font-display text-lg font-bold leading-snug text-navy sm:text-xl">
      {caseStudy.title}
    </h3>

    <p className="mt-3 text-sm font-semibold text-[#219AD6]">{caseStudy.metric}</p>

    <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-500">
      {caseStudy.description}
    </p>

    <Link
      href={caseStudy.cta.href}
      className="group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy transition-colors hover:text-[#219AD6]"
    >
      {caseStudy.cta.text}
      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
    </Link>
  </article>
);
