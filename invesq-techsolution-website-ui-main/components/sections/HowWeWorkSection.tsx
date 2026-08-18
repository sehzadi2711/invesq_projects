import React from 'react';
import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { CurvedArrow } from '@/components/ui/icons/CurvedArrow';
import { ProcessStepIcon } from '@/components/ui/ProcessStepIcon';
import { ProcessDetailCard } from '@/components/ui/ProcessDetailCard';
import { HOW_WE_WORK_CONTENT } from '@/lib/constants';

export const HowWeWorkSection: React.FC = () => {
  const content = HOW_WE_WORK_CONTENT;

  return (
    <section className="relative overflow-hidden py-16 md:py-24">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src={content.backgroundImage}
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-navy/55" />
      </div>

      <Container className="relative z-10">
        {/* Top overview card */}
        <div className="mb-6 rounded-[1.75rem] bg-white p-6 shadow-[0_20px_60px_rgba(0,0,0,0.25)] sm:p-8 md:mb-8 md:rounded-[2rem] md:p-10 lg:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr_1.1fr] lg:gap-10 xl:gap-12">
            {/* Left — heading */}
            <div className="flex h-full flex-col">
              <div className="mb-5 inline-flex items-center gap-2.5">
                <CurvedArrow className="h-[9px] w-[17px] text-[#219AD6]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#219AD6] md:text-xs">
                  {content.label}
                </span>
              </div>

              <h2 className="font-display text-[1.5rem] font-bold leading-tight text-navy sm:text-2xl md:text-[1.85rem] lg:text-[2rem]">
                <span className="block">{content.headline}</span>
                <span className="mt-1 block font-medium text-slate-400">{content.headlineMuted}</span>
              </h2>

              <p className="mt-auto pt-8 text-sm leading-relaxed text-slate-500 md:pt-10 md:text-[15px]">
                {content.description}
              </p>
            </div>

            {/* Middle — process image */}
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[280px] overflow-hidden rounded-2xl sm:max-w-[320px] lg:mx-0 lg:max-w-none">
              <Image
                src={content.processImage}
                alt={content.processImageAlt}
                fill
                className="object-cover transition-transform duration-700 hover:scale-105"
                sizes="(max-width: 1024px) 320px, 28vw"
              />
            </div>

            {/* Right — process list */}
            <ul className="flex flex-col gap-5 md:gap-6">
              {content.steps.map((step) => (
                <li key={step.id} className="flex items-start gap-3.5">
                  <ProcessStepIcon icon={step.icon} number={step.number} />
                  <div className="min-w-0 pt-0.5">
                    <h3 className="text-sm font-semibold text-navy md:text-[15px]">{step.title}</h3>
                    <p className="mt-0.5 text-[12px] leading-snug text-slate-500 md:text-[13px]">
                      {step.shortDescription}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom detail cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 md:grid-cols-3 lg:grid-cols-5 lg:gap-5">
          {content.steps.map((step) => (
            <ProcessDetailCard key={step.id} step={step} />
          ))}
        </div>
      </Container>
    </section>
  );
};
