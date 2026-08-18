import React from 'react';
import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { CurvedArrow } from '@/components/ui/icons/CurvedArrow';
import { StatCard } from '@/components/ui/StatCard';
import { SOLUTIONS_CONTENT } from '@/lib/constants';

export const SolutionsSection: React.FC = () => {
  return (
    <section className="relative bg-white overflow-hidden">
      <Container>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 xl:gap-20 items-stretch">
          {/* Left Column - Content */}
          <div className="space-y-8">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2.5">
              <CurvedArrow className="w-[17px] h-[9px] text-[#219AD6]" />
              <span className="text-[11px] md:text-xs font-semibold tracking-[0.14em] uppercase text-navy">
                {SOLUTIONS_CONTENT.label}
              </span>
            </div>

            {/* Headline */}
            <h2 className="text-[1.75rem] sm:text-3xl md:text-[2.15rem] lg:text-[2.35rem] font-bold text-navy leading-tight font-display">
              {SOLUTIONS_CONTENT.headline}
            </h2>

            {/* Description */}
            <p className="text-sm md:text-[15px] text-slate-500 leading-relaxed">
              {SOLUTIONS_CONTENT.description}
            </p>

            {/* Statistics Grid - Side by side */}
            <div className="grid grid-cols-2 gap-8 md:gap-12 pt-4">
              {SOLUTIONS_CONTENT.statistics.map((stat, index) => (
                <StatCard
                  key={index}
                  value={stat.value}
                  description={stat.description}
                />
              ))}
            </div>
          </div>

          {/* Right Column - matches left content height on desktop */}
          <div className="relative min-h-[280px] sm:min-h-[320px] lg:min-h-0">
            <div className="absolute inset-0 bg-gray-100 rounded-3xl overflow-hidden">
              <Image
                src="/assets/images/solutions-hero.jpg"
                alt="Solutions Hero"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
