'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { CurvedArrow } from '@/components/ui/icons/CurvedArrow';
import { SoftImage } from '@/components/ui/SoftImage';
import { FeatureChip } from '@/components/ui/FeatureChip';
import { ArrowRight } from '@/components/ui/ArrowRight';
import { SERVICES_CATALOG } from '@/lib/services/constants';

export const ServicesCatalogSection: React.FC = () => {
  const [activeId, setActiveId] = useState(SERVICES_CATALOG.services[0].id);

  const services = SERVICES_CATALOG.services;
  const activeIndex = Math.max(
    0,
    services.findIndex((service) => service.id === activeId)
  );
  const active = services[activeIndex];

  const badge = SERVICES_CATALOG.badgeTemplate
    .replace('{current}', active.number)
    .replace('{total}', String(services.length).padStart(2, '0'));

  return (
    <section id="services" className="relative overflow-hidden bg-white py-14 md:py-20 lg:py-24">
      <Container>
        <div className="mx-auto mb-10 max-w-3xl text-center md:mb-14">
          <div className="mb-4 inline-flex items-center justify-center gap-2.5">
            <CurvedArrow className="h-[9px] w-[17px] text-[#219AD6]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400 md:text-xs">
              {SERVICES_CATALOG.label}
            </span>
          </div>

          <h2 className="font-display text-[1.55rem] font-bold leading-tight text-navy sm:text-[1.9rem] md:text-[2.35rem]">
            {SERVICES_CATALOG.headline}
          </h2>
        </div>

        <div className="grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-14 xl:gap-20">
          {/* Left — numbered service list */}
          <ul className="flex flex-col gap-1.5 md:gap-2">
            {services.map((service) => {
              const isActive = service.id === active.id;
              return (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => setActiveId(service.id)}
                    aria-current={isActive}
                    className="group flex w-full items-start gap-4 rounded-xl py-2.5 text-left transition-colors sm:gap-6 md:py-3"
                  >
                    <span
                      className={`font-display text-xl font-bold leading-tight transition-colors sm:text-2xl md:text-[1.75rem] ${
                        isActive ? 'text-navy' : 'text-slate-300 group-hover:text-slate-400'
                      }`}
                    >
                      {service.number}
                    </span>
                    <span
                      className={`font-display text-lg font-bold leading-snug transition-colors sm:text-xl md:text-[1.6rem] ${
                        isActive ? 'text-navy' : 'text-slate-300 group-hover:text-slate-400'
                      }`}
                    >
                      {service.title}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Right — active service detail */}
          <div>
            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[1.25rem] bg-slate-100 sm:aspect-[16/10] sm:rounded-[1.5rem]">
              <SoftImage
                key={active.id}
                src={active.image}
                alt={active.imageAlt}
                sizes="(max-width: 1024px) 100vw, 50vw"
              />

              <span className="absolute right-3 top-3 rounded-full bg-white/95 px-3 py-1.5 text-[10px] font-semibold text-navy shadow-sm backdrop-blur sm:right-4 sm:top-4 sm:text-[11px]">
                {badge}
              </span>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-slate-500 md:mt-6 md:text-[15px]">
              {active.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2 md:mt-6">
              {active.features.map((feature) => (
                <FeatureChip key={feature}>{feature}</FeatureChip>
              ))}
            </div>

            <Link
              href={active.cta.href}
              className="group mt-7 inline-flex items-center gap-2.5 rounded-full bg-navy px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-navy/15 transition-all duration-300 hover:bg-navy-light hover:shadow-lg hover:shadow-navy/25 md:mt-8"
            >
              {active.cta.text}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
};
