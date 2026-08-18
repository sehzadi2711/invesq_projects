import React from 'react';
import { Container } from '@/components/ui/Container';
import { CurvedArrow } from '@/components/ui/icons/CurvedArrow';
import { ABOUT_IDEA } from '@/lib/about/constants';

export const AboutIdeaSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-white py-14 md:py-20 lg:py-24">
      <Container>
        <div className="mb-5 inline-flex items-center gap-2.5">
          <CurvedArrow className="h-[9px] w-[17px] text-[#219AD6]" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-navy md:text-xs">
            {ABOUT_IDEA.label}
          </span>
        </div>

        <h2 className="max-w-4xl font-display text-[1.45rem] font-bold leading-snug text-navy sm:text-[1.75rem] md:text-[2rem] lg:text-[2.25rem]">
          {ABOUT_IDEA.statement}
        </h2>

        <p className="mt-6 max-w-3xl text-sm leading-relaxed text-slate-500 md:mt-8 md:text-[15px]">
          {ABOUT_IDEA.description}
        </p>

        <div className="mt-12 grid grid-cols-2 gap-8 border-t border-slate-100 pt-10 md:mt-16 md:grid-cols-4 md:gap-10 md:pt-12">
          {ABOUT_IDEA.statistics.map((stat) => (
            <div key={stat.value} className="space-y-2.5">
              <p className="font-display text-3xl font-bold leading-none tracking-tight text-navy md:text-4xl">
                {stat.value}
              </p>
              <p className="max-w-[14rem] text-xs leading-relaxed text-slate-500 sm:text-sm">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};
