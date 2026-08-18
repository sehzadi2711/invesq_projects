import React from 'react';

interface CarouselNavProps {
  onPrev: () => void;
  onNext: () => void;
  canPrev?: boolean;
  canNext?: boolean;
  variant?: 'outline' | 'filled';
  className?: string;
}

export const CarouselNav: React.FC<CarouselNavProps> = ({
  onPrev,
  onNext,
  canPrev = true,
  canNext = true,
  variant = 'outline',
  className = '',
}) => {
  const base =
    'flex h-11 w-11 items-center justify-center rounded-full transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-35';

  const styles =
    variant === 'outline'
      ? 'border border-slate-300 text-slate-600 hover:border-navy hover:text-navy hover:bg-white'
      : 'bg-slate-100 text-slate-700 hover:bg-navy hover:text-white';

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <button
        type="button"
        onClick={onPrev}
        disabled={!canPrev}
        aria-label="Previous slide"
        className={`${base} ${styles}`}
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        type="button"
        onClick={onNext}
        disabled={!canNext}
        aria-label="Next slide"
        className={`${base} ${styles}`}
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
};
