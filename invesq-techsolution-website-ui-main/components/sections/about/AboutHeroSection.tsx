import React from 'react';
import { Container } from '@/components/ui/Container';
import { CurvedArrow } from '@/components/ui/icons/CurvedArrow';
import { SoftImage } from '@/components/ui/SoftImage';
import { ABOUT_HERO } from '@/lib/about/constants';

export const AboutHeroSection: React.FC = () => {
  return (
    <section id="hero" className="relative overflow-hidden bg-white pt-24 pb-12 md:pt-28 md:pb-16">
      <Container>
        <div className="mb-8 grid gap-6 md:mb-10 md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:items-end md:gap-10 lg:mb-12 lg:gap-16">
          <div>
            <div className="mb-5 inline-flex items-center gap-2.5 md:mb-6">
              <CurvedArrow className="h-[9px] w-[17px] text-[#219AD6]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-navy md:text-xs">
                {ABOUT_HERO.label}
              </span>
            </div>

            <h1 className="font-display text-[1.85rem] font-bold leading-tight tracking-tight text-navy sm:text-4xl md:text-[2.75rem] lg:text-[3.15rem]">
              {ABOUT_HERO.headline}
            </h1>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-slate-500 md:justify-self-end md:text-[15px] md:leading-relaxed lg:max-w-sm">
            {ABOUT_HERO.description}
          </p>
        </div>

        <div className="relative aspect-[16/10] overflow-hidden rounded-[1.75rem] bg-slate-100 sm:aspect-[16/9] sm:rounded-[2rem] md:aspect-[21/9] md:rounded-[2.25rem]">
          <SoftImage
            src={ABOUT_HERO.image}
            alt={ABOUT_HERO.imageAlt}
            priority
            sizes="(max-width: 1280px) 100vw, 1280px"
          />
        </div>
      </Container>
    </section>
  );
};
