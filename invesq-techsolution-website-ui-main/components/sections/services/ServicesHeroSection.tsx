import React from 'react';
import { Container } from '@/components/ui/Container';
import { CurvedArrow } from '@/components/ui/icons/CurvedArrow';
import { Button } from '@/components/ui/Button';
import { SoftImage } from '@/components/ui/SoftImage';
import { RotatingWord } from '@/components/ui/RotatingWord';
import { SERVICES_HERO } from '@/lib/services/constants';

export const ServicesHeroSection: React.FC = () => {
  return (
    <section id="hero" className="relative overflow-hidden bg-white pt-24 pb-12 md:pt-28 md:pb-16">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-20">
          {/* Left — headline and CTAs */}
          <div>
            <div className="mb-5 inline-flex items-center gap-2.5 md:mb-6">
              <CurvedArrow className="h-[9px] w-[17px] text-[#219AD6]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-navy md:text-xs">
                {SERVICES_HERO.label}
              </span>
            </div>

            <h1 className="font-display text-[2rem] font-bold leading-[1.12] tracking-tight text-navy sm:text-[2.5rem] md:text-[3rem] lg:text-[3.25rem]">
              <span className="block">{SERVICES_HERO.headlinePrefix}</span>
              <RotatingWord
                words={SERVICES_HERO.rotatingWords}
                className="mt-1 text-[#219AD6]"
              />
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-500 md:mt-6 md:text-[15px]">
              {SERVICES_HERO.description}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center md:mt-10">
              <Button href={SERVICES_HERO.primaryCta.href} variant="primary" size="md">
                {SERVICES_HERO.primaryCta.text}
              </Button>
              <Button href={SERVICES_HERO.secondaryCta.href} variant="secondary" size="md">
                {SERVICES_HERO.secondaryCta.text}
              </Button>
            </div>
          </div>

          {/* Right — hero image */}
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.5rem] bg-slate-100 sm:aspect-[16/10] sm:rounded-[1.75rem] lg:aspect-[5/4]">
            <SoftImage
              src={SERVICES_HERO.image}
              alt={SERVICES_HERO.imageAlt}
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </Container>
    </section>
  );
};
