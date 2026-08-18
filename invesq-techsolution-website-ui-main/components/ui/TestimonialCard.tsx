'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Testimonial } from '@/lib/types';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

function getInitials(name: string) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export const TestimonialCard: React.FC<TestimonialCardProps> = ({ testimonial }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="flex h-full min-h-[280px] w-[340px] shrink-0 flex-col justify-between rounded-2xl bg-[#F3F4F6] p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg sm:w-[400px] sm:p-8 md:min-h-[300px] md:w-[440px]">
      <blockquote className="text-sm leading-relaxed text-navy sm:text-[15px]">
        &ldquo;{testimonial.quote}&rdquo;
      </blockquote>

      <div className="mt-8 flex items-center gap-3.5">
        <div className="relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#219AD6]/15 text-xs font-semibold text-[#219AD6]">
          {!imgError ? (
            <Image
              src={testimonial.avatar}
              alt={testimonial.name}
              fill
              className="object-cover"
              sizes="44px"
              onError={() => setImgError(true)}
            />
          ) : (
            <span aria-hidden="true">{getInitials(testimonial.name)}</span>
          )}
        </div>
        <div>
          <p className="text-sm font-semibold text-navy">{testimonial.name}</p>
          <p className="text-xs text-slate-500">{testimonial.role}</p>
        </div>
      </div>
    </article>
  );
};
