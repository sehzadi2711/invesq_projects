import React from 'react';
import Link from 'next/link';

export const FloatingCTA: React.FC = () => (
  <Link
    href="/contact"
    className="fixed right-0 top-1/2 z-40 -translate-y-1/2 hidden lg:flex flex-col items-center gap-3 bg-navy text-white px-2.5 py-5 rounded-l-xl shadow-lg shadow-navy/20 hover:bg-navy-light hover:pr-3.5 transition-all duration-300 group"
    aria-label="Schedule a meeting"
  >
    <svg
      className="w-4 h-4 shrink-0 group-hover:scale-110 transition-transform"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
      />
    </svg>
    <span className="text-vertical text-[11px] font-semibold tracking-[0.18em] uppercase whitespace-nowrap">
      Schedule a Meeting
    </span>
  </Link>
);
