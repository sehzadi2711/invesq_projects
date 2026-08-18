'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Container } from '@/components/ui/Container';
import { CurvedArrow } from '@/components/ui/icons/CurvedArrow';
import { CarouselNav } from '@/components/ui/CarouselNav';
import { TeamMemberCard } from '@/components/ui/TeamMemberCard';
import { ABOUT_TEAM } from '@/lib/about/constants';

export const AboutTeamSection: React.FC = () => {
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
    const amount = (card?.clientWidth ?? 240) + 20;
    el.scrollBy({ left: direction === 'next' ? amount : -amount, behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden bg-white py-14 md:py-20 lg:py-24">
      <Container>
        <div className="mb-8 flex flex-col gap-5 md:mb-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2.5">
              <CurvedArrow className="h-[9px] w-[17px] text-[#219AD6]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400 md:text-xs">
                {ABOUT_TEAM.label}
              </span>
            </div>

            <h2 className="font-display text-[1.75rem] font-bold leading-tight text-navy sm:text-3xl md:text-[2.15rem]">
              {ABOUT_TEAM.headline}
            </h2>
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
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth pb-2 sm:gap-5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {ABOUT_TEAM.members.map((member) => (
            <TeamMemberCard key={member.id} member={member} />
          ))}
        </div>
      </Container>
    </section>
  );
};
