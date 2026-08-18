import React from 'react';
import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { CurvedArrow } from '@/components/ui/icons/CurvedArrow';
import { IndustryBadgePill } from '@/components/ui/IndustryBadgePill';
import { INDUSTRIES_CONTENT } from '@/lib/constants';

export const IndustriesSection: React.FC = () => {
  const content = INDUSTRIES_CONTENT;

  return (
    <section className="relative overflow-hidden bg-white pb-14 md:pb-20">
      <Container>
        <div className="mb-8 flex items-center justify-center gap-2.5 md:mb-10">
          <CurvedArrow className="h-[9px] w-[17px] text-[#219AD6]" />
          <h2 className="text-[12px] font-semibold uppercase tracking-[0.16em] text-navy md:text-sm">
            {content.label}
          </h2>
        </div>

        <div className="relative mx-auto w-full max-w-6xl">
          <div className="relative aspect-[1202/442] w-full overflow-hidden rounded-[1.25rem] md:rounded-[1.75rem]">
            <Image
              src={content.chartImage}
              alt="Industries we serve radar chart"
              fill
              className="object-cover object-center"
              sizes="(max-width: 1280px) 100vw, 1152px"
            />

            {content.badges.map((badge) => (
              <IndustryBadgePill key={badge.id} badge={badge} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};
