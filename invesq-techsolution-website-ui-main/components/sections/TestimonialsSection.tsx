'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Container } from '@/components/ui/Container';
import { CurvedArrow } from '@/components/ui/icons/CurvedArrow';
import { CarouselNav } from '@/components/ui/CarouselNav';
import { TestimonialCard } from '@/components/ui/TestimonialCard';
import { TESTIMONIALS_CONTENT } from '@/lib/constants';

export const TestimonialsSection: React.FC = () => {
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
    const amount = (card?.clientWidth ?? 400) + 24;
    el.scrollBy({ left: direction === 'next' ? amount : -amount, behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden bg-white">
      <Container>
        <div className="mb-10 max-w-2xl md:mb-12">
          <div className="mb-5 inline-flex items-center gap-2.5">
            <CurvedArrow className="h-[9px] w-[17px] text-[#219AD6]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#219AD6] md:text-xs">
              {TESTIMONIALS_CONTENT.label}
            </span>
          </div>

          <h2 className="font-display text-[1.75rem] font-bold leading-tight text-navy sm:text-3xl md:text-[2.15rem]">
            {TESTIMONIALS_CONTENT.headline}
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-slate-500 md:text-[15px]">
            {TESTIMONIALS_CONTENT.description}
          </p>
        </div>

        <div
          ref={trackRef}
          className="mb-8 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {TESTIMONIALS_CONTENT.testimonials.map((testimonial) => (
            <div key={testimonial.id} className="snap-start">
              <TestimonialCard testimonial={testimonial} />
            </div>
          ))}
        </div>

        <CarouselNav
          onPrev={() => scrollByCard('prev')}
          onNext={() => scrollByCard('next')}
          canPrev={canPrev}
          canNext={canNext}
          variant="filled"
        />
      </Container>
    </section>
  );
};
