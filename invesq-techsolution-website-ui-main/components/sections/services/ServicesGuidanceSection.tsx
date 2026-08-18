import React from 'react';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { CurvedArrow } from '@/components/ui/icons/CurvedArrow';
import { ArrowRight } from '@/components/ui/ArrowRight';
import { CaseStudyCard } from '@/components/ui/CaseStudyCard';
import { SERVICES_GUIDANCE, SERVICES_CASE_STUDIES } from '@/lib/services/constants';

export const ServicesGuidanceSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-white py-14 md:py-20 lg:py-24">
      <Container>
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-14 xl:gap-20">
          {/* Left — question */}
          <div>
            <span className="mb-6 block h-[3px] w-28 rounded-full bg-[#219AD6] md:mb-8" aria-hidden="true" />

            <div className="mb-3 inline-flex items-center gap-2.5">
              <CurvedArrow className="h-[9px] w-[17px] text-[#219AD6]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-navy md:text-xs">
                {SERVICES_GUIDANCE.label}
              </span>
            </div>

            <h2 className="font-display text-[1.6rem] font-bold leading-tight text-navy sm:text-[1.85rem] md:text-[2.1rem]">
              {SERVICES_GUIDANCE.headline}
            </h2>
          </div>

          {/* Right — answer and CTA */}
          <div className="lg:pt-14">
            <p className="text-sm leading-relaxed text-slate-500 md:text-[15px]">
              {SERVICES_GUIDANCE.description}
            </p>

            <div className="mt-8 flex md:mt-10 md:justify-center">
              <Link
                href={SERVICES_GUIDANCE.cta.href}
                className="group inline-flex items-center gap-2.5 rounded-full bg-navy px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-navy/15 transition-all duration-300 hover:bg-navy-light hover:shadow-lg hover:shadow-navy/25"
              >
                {SERVICES_GUIDANCE.cta.text}
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>

        {/* Case studies */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 md:mt-20 lg:grid-cols-3 lg:gap-6">
          {SERVICES_CASE_STUDIES.caseStudies.map((caseStudy) => (
            <CaseStudyCard key={caseStudy.id} caseStudy={caseStudy} />
          ))}
        </div>
      </Container>
    </section>
  );
};
