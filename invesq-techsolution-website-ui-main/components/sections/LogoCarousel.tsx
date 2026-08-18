'use client';

import React from 'react';
import Image from 'next/image';
import { BRAND_LOGOS } from '@/lib/constants';

export const LogoCarousel: React.FC = () => {
  const duplicatedLogos = [...BRAND_LOGOS, ...BRAND_LOGOS, ...BRAND_LOGOS];

  return (
    <div className="relative w-full overflow-hidden py-8 border-t border-gray-100">
      <div className="absolute left-0 top-0 bottom-0 w-24 md:w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 md:w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

      <div className="flex animate-scroll">
        {duplicatedLogos.map((logo, index) => (
          <div key={`${logo.name}-${index}`} className="flex-shrink-0 mx-8 md:mx-12 group">
            <div className="flex items-center justify-center h-14 w-44 md:h-16 md:w-48 transition-transform duration-300 group-hover:scale-105">
              <Image
                src={logo.image}
                alt={logo.alt}
                width={200}
                height={60}
                className="opacity-50 group-hover:opacity-100 transition-opacity duration-300"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
