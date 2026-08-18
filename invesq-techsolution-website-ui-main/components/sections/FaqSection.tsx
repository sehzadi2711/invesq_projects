'use client';

import React, { useState } from 'react';
import { Container } from '@/components/ui/Container';
import { CurvedArrow } from '@/components/ui/icons/CurvedArrow';
import { FaqItem } from '@/components/ui/FaqItem';
import { FAQ_CONTENT } from '@/lib/constants';

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_CONTENT.items[0]?.id ?? null);

  const handleToggle = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section className="relative overflow-hidden bg-white py-16 md:py-24">
      <Container size="md">
        <div className="mb-10 text-center md:mb-12">
          <div className="mb-5 inline-flex items-center justify-center gap-2.5">
            <CurvedArrow className="h-[9px] w-[17px] text-[#219AD6]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-navy sm:text-xs">
              {FAQ_CONTENT.label}
            </span>
          </div>

          <h2 className="font-display text-[1.75rem] font-bold leading-tight text-navy sm:text-3xl md:text-[2.15rem]">
            {FAQ_CONTENT.headline}
          </h2>
        </div>

        <div className="mx-auto flex max-w-3xl flex-col gap-4 sm:gap-5">
          {FAQ_CONTENT.items.map((item) => (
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
