import React from 'react';
import { Container } from '@/components/ui/Container';
import { CurvedArrow } from '@/components/ui/icons/CurvedArrow';
import { LogoCarousel } from '@/components/sections/LogoCarousel';
import { HERO_CONTENT } from '@/lib/constants';

export const HeroSection: React.FC = () => {
  return (
    <section id="hero" className="relative bg-white pt-24 md:pt-28 pb-10 md:pb-16 overflow-hidden">
      <Container>
        <div className="text-center max-w-4xl mx-auto">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2.5 mb-5 md:mb-6 animate-fade-in">
            <CurvedArrow className="w-[17px] h-[9px] text-[#219AD6]" />
            <span className="text-[11px] md:text-xs font-semibold tracking-[0.14em] uppercase text-navy">
              {HERO_CONTENT.label}
            </span>
          </div>

          {/* Headline — matches reference line breaks */}
          <h1 className="font-display font-bold text-navy tracking-tight leading-[1.15] mb-4 md:mb-5 animate-fade-in-up">
            <span className="block text-[1.85rem] sm:text-4xl md:text-5xl lg:text-[3.25rem]">
              One partner for your
            </span>
            <span className="mt-1 md:mt-1.5 flex flex-wrap items-center justify-center gap-2.5 md:gap-3.5 text-[1.85rem] sm:text-4xl md:text-5xl lg:text-[3.25rem]">
              <span>business</span>
              <span
                className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 rounded-xl md:rounded-2xl bg-navy shadow-lg shadow-navy/20 shrink-0 hover:scale-105 transition-transform duration-300"
                aria-hidden="true"
              >
                <CurvedArrow className="w-5 h-auto sm:w-6 md:w-7 text-[#219AD6]" />
              </span>
              <span>growth.</span>
            </span>
          </h1>

          {/* Subheadline */}
          <h2 className="font-display font-medium text-lg sm:text-xl md:text-2xl lg:text-[1.75rem] text-slate-400 mb-5 md:mb-6 animate-fade-in-up animation-delay-200">
            {HERO_CONTENT.subheadline}
          </h2>

          {/* Description */}
          <p className="text-sm sm:text-[15px] md:text-base text-slate-500 leading-relaxed max-w-2xl mx-auto animate-fade-in-up animation-delay-400">
            {HERO_CONTENT.description}
          </p>
        </div>
      </Container>

      <div className="relative mt-12 md:mt-16 animate-fade-in animation-delay-600">
        <LogoCarousel />
      </div>
    </section>
  );
};
