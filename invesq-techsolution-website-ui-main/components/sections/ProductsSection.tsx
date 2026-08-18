import React from 'react';
import { Container } from '@/components/ui/Container';
import { CurvedArrow } from '@/components/ui/icons/CurvedArrow';
import { ProductCard } from '@/components/ui/ProductCard';
import { PRODUCTS_CONTENT } from '@/lib/constants';

export const ProductsSection: React.FC = () => {
  const [crm, erp, logistic] = PRODUCTS_CONTENT.products;

  return (
    <section id="products" className="relative overflow-hidden bg-white py-16 md:py-24">
      <Container>
        {/* Section header */}
        <div className="mb-12 md:mb-14">
          <div className="mb-5 inline-flex items-center gap-2.5 md:mb-6">
            <CurvedArrow className="h-[9px] w-[17px] text-[#219AD6]" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-navy md:text-xs">
              {PRODUCTS_CONTENT.label}
            </span>
          </div>

          <div className="grid items-end gap-6 lg:grid-cols-2 lg:gap-16">
            <h2 className="font-display text-[1.75rem] font-bold leading-tight text-navy sm:text-3xl md:text-[2.15rem] lg:text-[2.35rem]">
              {PRODUCTS_CONTENT.headline}
            </h2>

            <p className="max-w-xl text-sm leading-relaxed text-slate-500 md:text-[15px] lg:pt-1">
              {PRODUCTS_CONTENT.description}
            </p>
          </div>
        </div>

        {/* Asymmetric product grid — left tall card = height of two right cards */}
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-7">
          <div className="lg:min-h-[680px]">
            <ProductCard {...crm} className="h-full" />
          </div>

          <div className="flex flex-col gap-6 lg:gap-7 lg:min-h-[680px]">
            <ProductCard {...erp} className="flex-1" />
            <ProductCard {...logistic} className="flex-1" />
          </div>
        </div>
      </Container>
    </section>
  );
};
