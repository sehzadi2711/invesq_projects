'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Container } from '@/components/ui/Container';
import { CurvedArrow } from '@/components/ui/icons/CurvedArrow';
import { CarouselNav } from '@/components/ui/CarouselNav';
import { ServiceCard } from '@/components/ui/ServiceCard';
import { SERVICES_CONTENT } from '@/lib/constants';

export const ServicesSection: React.FC = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateNav = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < maxScroll - 8);
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    updateNav();
    el.addEventListener('scroll', updateNav, { passive: true });
    window.addEventListener('resize', updateNav);
    return () => {
      el.removeEventListener('scroll', updateNav);
      window.removeEventListener('resize', updateNav);
    };
  }, [updateNav]);

  const scrollByCard = (direction: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector('article');
    const amount = (card?.clientWidth ?? 300) + 20;
    el.scrollBy({ left: direction === 'next' ? amount : -amount, behavior: 'smooth' });
  };

  return (
    <section id="services" className="relative overflow-hidden bg-white py-16 md:py-24">
      <Container>
        <div className="mb-10 flex flex-col gap-6 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2.5">
              <CurvedArrow className="h-[9px] w-[17px] text-[#219AD6]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#219AD6] md:text-xs">
                {SERVICES_CONTENT.label}
              </span>
            </div>

            <h2 className="font-display text-[1.75rem] font-bold leading-tight text-navy sm:text-3xl md:text-[2.15rem]">
              {SERVICES_CONTENT.headline}
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-500 md:text-[15px]">
              {SERVICES_CONTENT.description}
            </p>
          </div>

          <CarouselNav
            onPrev={() => scrollByCard('prev')}
            onNext={() => scrollByCard('next')}
            canPrev={canPrev}
            canNext={canNext}
            variant="outline"
            className="shrink-0 self-start md:self-end"
          />
        </div>

        <div
          ref={trackRef}
          className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {SERVICES_CONTENT.services.map((service) => (
            <div key={service.id} className="snap-start">
              <ServiceCard service={service} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};
