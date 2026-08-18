import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/lib/types';

type ProductCardProps = Product & {
  className?: string;
};

const themeStyles = {
  light: {
    container: 'bg-[#F3F4F6]',
    title: 'text-navy',
    highlight: 'text-[#219AD6]',
    description: 'text-slate-600',
    button:
      'border border-navy/80 bg-transparent text-navy hover:bg-navy hover:text-white',
  },
  dark: {
    container: 'bg-navy',
    title: 'text-white',
    highlight: 'text-[#219AD6]',
    description: 'text-white/90',
    button:
      'border border-white bg-transparent text-white hover:bg-white hover:text-navy',
  },
  cyan: {
    container: 'bg-[#219AD6]',
    title: 'text-white',
    highlight: 'text-white',
    description: 'text-white/95',
    button:
      'border border-white bg-transparent text-white hover:bg-white hover:text-[#219AD6]',
  },
} as const;

function ProductTitle({
  title,
  highlightWords = [],
  titleClass,
  highlightClass,
}: {
  title: string;
  highlightWords?: string[];
  titleClass: string;
  highlightClass: string;
}) {
  const highlights = new Set(highlightWords.map((word) => word.toLowerCase()));

  return (
    <h3 className={`text-lg md:text-xl font-semibold leading-snug ${titleClass}`}>
      {title.split(' ').map((word, index) => {
        const isHighlighted = highlights.has(word.toLowerCase());
        return (
          <React.Fragment key={`${word}-${index}`}>
            <span className={isHighlighted ? highlightClass : undefined}>{word}</span>
            {index < title.split(' ').length - 1 ? ' ' : null}
          </React.Fragment>
        );
      })}
    </h3>
  );
}

export const ProductCard: React.FC<ProductCardProps> = ({
  title,
  highlightWords,
  description,
  image,
  imageAlt,
  cta,
  theme,
  layout,
  className = '',
}) => {
  const styles = themeStyles[theme];

  if (layout === 'vertical') {
    return (
      <article
        className={`group relative flex h-full flex-col overflow-hidden rounded-[1.5rem] p-8 md:p-10 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(11,27,51,0.25)] ${styles.container} ${className}`}
      >
        {/* Circular image + evenly spaced echo rings */}
        <div className="relative mb-10 h-[11.5rem] w-full max-w-[22rem] shrink-0 md:mb-12 md:h-[13.5rem]">
          <div className="relative z-10 h-[11.5rem] w-[11.5rem] overflow-hidden rounded-full shadow-md transition-transform duration-500 group-hover:scale-[1.03] md:h-[13.5rem] md:w-[13.5rem]">
            <Image
              src={image}
              alt={imageAlt}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              sizes="(max-width: 768px) 184px, 216px"
            />
          </div>

          {/* Echo rings — same size as building circle, equal 1.5rem gaps */}
          <div className="pointer-events-none absolute left-0 top-0 z-0 h-full w-full" aria-hidden="true">
            <span className="absolute left-6 top-0 h-[11.5rem] w-[11.5rem] rounded-full border border-[#219AD6]/45 md:left-6 md:h-[13.5rem] md:w-[13.5rem]" />
            <span className="absolute left-12 top-0 h-[11.5rem] w-[11.5rem] rounded-full border border-[#219AD6]/30 md:left-12 md:h-[13.5rem] md:w-[13.5rem]" />
            {/* Outermost ring — accent dot sits on this stroke */}
            <span className="absolute left-[4.5rem] top-0 h-[11.5rem] w-[11.5rem] rounded-full border border-[#219AD6]/20 md:left-[4.5rem] md:h-[13.5rem] md:w-[13.5rem]">
              <span className="absolute left-[88%] top-[18%] h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#219AD6]" />
            </span>
          </div>
        </div>

        <div className="relative z-10 flex flex-1 flex-col">
          <ProductTitle
            title={title}
            highlightWords={highlightWords}
            titleClass={styles.title}
            highlightClass={styles.highlight}
          />

          <p className={`mt-4 text-sm leading-relaxed ${styles.description}`}>{description}</p>

          <div className="mt-auto pt-8">
            <Link
              href={cta.href}
              className={`inline-flex items-center justify-center rounded-full px-6 py-2.5 text-sm font-semibold transition-all duration-300 ${styles.button}`}
            >
              {cta.text}
            </Link>
          </div>
        </div>
      </article>
    );
  }

  // Horizontal layout — content ~58% / image ~42%
  return (
    <article
      className={`group relative flex h-full min-h-[300px] overflow-hidden rounded-[1.5rem] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(11,27,51,0.35)] ${styles.container} ${className}`}
    >
      <div className="grid h-full w-full grid-cols-1 md:grid-cols-[1.35fr_1fr]">
        <div className="relative z-10 flex flex-col justify-center p-7 md:p-8 lg:p-9">
          <ProductTitle
            title={title}
            highlightWords={highlightWords}
            titleClass={styles.title}
            highlightClass={styles.highlight}
          />

          <p className={`mt-3 text-sm leading-relaxed ${styles.description}`}>
            {description}
          </p>

          <div className="mt-6">
            <Link
              href={cta.href}
              className={`inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${styles.button}`}
            >
              {cta.text}
            </Link>
          </div>
        </div>

        <div className="relative min-h-[220px] md:min-h-full overflow-hidden">
          <Image
            src={image}
            alt={imageAlt}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, 40vw"
          />
        </div>
      </div>
    </article>
  );
};
