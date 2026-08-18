'use client';

import React, { useState } from 'react';
import { Container } from '@/components/ui/Container';
import { CurvedArrow } from '@/components/ui/icons/CurvedArrow';
import { FaqItem } from '@/components/ui/FaqItem';
import { SERVICES_FAQ } from '@/lib/services/constants';

export const ServicesFaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(SERVICES_FAQ.items[0]?.id ?? null);

  const handleToggle = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section className="relative overflow-hidden bg-white py-14 md:py-20 lg:py-24">
      <Container size="md">
        <div className="mb-8 text-center md:mb-12">
          <div className="mb-4 inline-flex items-center justify-center gap-2.5">
            <CurvedArrow className="h-[9px] w-[17px] text-[#219AD6]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-navy sm:text-[11px] md:text-xs">
              {SERVICES_FAQ.label}
            </span>
          </div>

          <h2 className="font-display text-[1.6rem] font-bold leading-tight text-navy sm:text-[1.9rem] md:text-[2.35rem]">
            {SERVICES_FAQ.headline}
          </h2>
        </div>

        <div className="mx-auto flex max-w-3xl flex-col gap-4 sm:gap-5">
          {SERVICES_FAQ.items.map((item) => (
            <FaqItem
              key={item.id}
              item={item}
              isOpen={openId === item.id}
              onToggle={() => handleToggle(item.id)}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};
