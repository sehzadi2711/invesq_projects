import React from 'react';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { SoftImage } from '@/components/ui/SoftImage';
import { ArrowRight } from '@/components/ui/ArrowRight';
import { SERVICES_CTA } from '@/lib/services/constants';

export const ServicesCtaSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-white pb-16 pt-4 md:pb-24">
      <Container>
        <div className="relative overflow-hidden rounded-[1.75rem] bg-[#F3F4F6] px-6 py-16 sm:rounded-[2rem] sm:px-10 md:py-24 lg:py-28">
          {/* Scattered team avatars */}
          {SERVICES_CTA.avatars.map((avatar) => (
            <span
              key={avatar.id}
              className={`absolute -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full bg-white shadow-md ring-4 ring-white ${
                avatar.desktopOnly ? 'hidden md:block' : 'hidden sm:block'
              }`}
              style={{
                top: avatar.top,
                left: avatar.left,
                width: avatar.size,
                height: avatar.size,
              }}
              aria-hidden="true"
            >
              <span className="relative block h-full w-full">
                <SoftImage
                  src={avatar.image}
                  alt={avatar.alt}
                  className="object-cover"
                  sizes="64px"
                />
              </span>
            </span>
          ))}

          <div className="relative mx-auto max-w-xl text-center">
            <h2 className="font-display text-[1.75rem] font-bold leading-tight text-navy sm:text-3xl md:text-[2.35rem]">
              {SERVICES_CTA.headline}
            </h2>

            <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-slate-500 md:text-[15px]">
              {SERVICES_CTA.description}
            </p>

            <Link
              href={SERVICES_CTA.cta.href}
              className="group mt-8 inline-flex items-center gap-2.5 rounded-full bg-navy px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-navy/15 transition-all duration-300 hover:bg-navy-light hover:shadow-lg hover:shadow-navy/25"
            >
              {SERVICES_CTA.cta.text}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
};
