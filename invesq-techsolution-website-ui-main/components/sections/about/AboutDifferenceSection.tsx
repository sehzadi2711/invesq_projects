import React from 'react';
import { Container } from '@/components/ui/Container';
import { CurvedArrow } from '@/components/ui/icons/CurvedArrow';
import { DifferenceIconGlyph } from '@/components/ui/DifferenceIconGlyph';
import { ABOUT_DIFFERENCE } from '@/lib/about/constants';

export const AboutDifferenceSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-white py-14 md:py-20 lg:py-24">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20">
          {/* Left — difference pitch + feature cards */}
          <div>
            <div className="mb-5 inline-flex items-center gap-2.5">
              <CurvedArrow className="h-[9px] w-[17px] text-[#219AD6]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400 md:text-xs">
                {ABOUT_DIFFERENCE.label}
              </span>
            </div>

            <h2 className="max-w-lg font-display text-[1.75rem] font-bold leading-tight text-navy sm:text-3xl md:text-[2.15rem]">
              {ABOUT_DIFFERENCE.headline}
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-relaxed text-slate-500 md:text-[15px]">
              {ABOUT_DIFFERENCE.description}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4">
              {ABOUT_DIFFERENCE.features.map((feature) => (
                <div
                  key={feature.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300"
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#219AD6]/10 text-[#219AD6]">
                    <DifferenceIconGlyph icon={feature.icon} />
                  </div>
                  <p className="text-sm font-medium leading-snug text-navy">{feature.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right — process steps */}
          <div className="lg:pt-2">
            <ul className="divide-y divide-slate-200">
              {ABOUT_DIFFERENCE.steps.map((step) => (
                <li key={step.id} className="py-6 first:pt-0 last:pb-0 md:py-7">
                  <div className="mb-2 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                    <span className="font-display text-xl font-bold text-navy md:text-2xl">
                      {step.number}
                    </span>
                    <h3 className="font-display text-lg font-bold text-navy md:text-xl">
                      {step.title}
                    </h3>
                  </div>
                  <p className="max-w-md text-sm leading-relaxed text-slate-500 md:text-[15px]">
                    {step.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
};
