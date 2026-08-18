import React from 'react';
import { Container } from '@/components/ui/Container';
import { CurvedArrow } from '@/components/ui/icons/CurvedArrow';
import { SoftImage } from '@/components/ui/SoftImage';
import { ABOUT_PRINCIPLES } from '@/lib/about/constants';

export const AboutPrinciplesSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-white py-14 md:py-20 lg:py-24">
      <Container>
        <div className="grid items-stretch gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-20">
          {/* Left image — matches content height on desktop */}
          <div className="relative order-2 min-h-[280px] sm:min-h-[340px] lg:order-1 lg:min-h-0">
            <div className="absolute inset-0 overflow-hidden rounded-[1.75rem] bg-slate-100 sm:rounded-[2rem]">
              <SoftImage
                src={ABOUT_PRINCIPLES.image}
                alt={ABOUT_PRINCIPLES.imageAlt}
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>

          {/* Right content */}
          <div className="order-1 lg:order-2">
            <div className="mb-5 inline-flex items-center gap-2.5">
              <CurvedArrow className="h-[9px] w-[17px] text-[#219AD6]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#219AD6] md:text-xs">
                {ABOUT_PRINCIPLES.label}
              </span>
            </div>

            <h2 className="font-display text-[1.65rem] font-bold leading-tight text-navy sm:text-3xl md:text-[2.05rem]">
              {ABOUT_PRINCIPLES.headline}
            </h2>

            <p className="mt-5 text-sm leading-relaxed text-slate-500 md:text-[15px]">
              {ABOUT_PRINCIPLES.description}
            </p>

            <ul className="mt-8 space-y-4">
              {ABOUT_PRINCIPLES.principles.map((principle) => (
                <li key={principle} className="flex items-start gap-3">
                  <span
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#219AD6] text-white"
                    aria-hidden="true"
                  >
                    <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  <span className="text-sm font-medium leading-snug text-[#219AD6] md:text-[15px]">
                    {principle}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
};
