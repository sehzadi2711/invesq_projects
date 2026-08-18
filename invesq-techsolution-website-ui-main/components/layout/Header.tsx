'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Logo } from '@/components/ui/Logo';
import { NAVIGATION_ITEMS } from '@/lib/constants';

export const Header: React.FC = () => {
  const [isPastHero, setIsPastHero] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const updateNavMode = () => {
      // Switch to bottom dock after a small scroll past the top
      setIsPastHero(window.scrollY > 80);
    };

    updateNavMode();
    window.addEventListener('scroll', updateNavMode, { passive: true });
    window.addEventListener('resize', updateNavMode);
    return () => {
      window.removeEventListener('scroll', updateNavMode);
      window.removeEventListener('resize', updateNavMode);
    };
  }, []);

  // Close mobile menu when switching to bottom dock
  useEffect(() => {
    if (isPastHero) setIsMobileMenuOpen(false);
  }, [isPastHero]);

  return (
    <>
      {/* Top transparent header — visible while Hero is in view */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out ${
          isPastHero
            ? 'pointer-events-none -translate-y-full opacity-0'
            : 'translate-y-0 opacity-100'
        }`}
      >
        <div className="mx-auto w-full px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20">
          <nav className="flex w-full items-center justify-between gap-4 py-4 md:py-5">
            <Logo />

            <div className="hidden items-center gap-8 lg:gap-10 md:flex">
              <ul className="flex items-center gap-6 lg:gap-8">
                {NAVIGATION_ITEMS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-[13px] font-medium tracking-[0.08em] uppercase text-navy/80 transition-colors duration-200 hover:text-navy lg:text-[14px]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <Button href="/contact" variant="accent" size="sm">
                Get Started
              </Button>
            </div>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="rounded-lg p-2 text-navy transition-colors hover:bg-navy/5 md:hidden"
              aria-label="Toggle mobile menu"
              aria-expanded={isMobileMenuOpen}
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </nav>

          <div
            className={`overflow-hidden transition-all duration-300 ease-in-out md:hidden ${
              isMobileMenuOpen ? 'max-h-80 opacity-100 pb-4' : 'max-h-0 opacity-0'
            }`}
          >
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-lg">
              <ul className="flex flex-col gap-1">
                {NAVIGATION_ITEMS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block rounded-lg px-2 py-2.5 text-sm font-medium uppercase tracking-wide text-navy/80 hover:bg-slate-50 hover:text-navy"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>

              <Button href="/contact" variant="accent" size="sm" className="mt-3 w-full">
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Bottom sticky dock — visible after scrolling past Hero */}
      <div
        className={`fixed bottom-5 left-1/2 z-50 w-[calc(100%-1.5rem)] max-w-3xl -translate-x-1/2 transition-all duration-500 ease-out sm:bottom-6 sm:w-auto ${
          isPastHero
            ? 'pointer-events-auto translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-8 opacity-0'
        }`}
      >
        <nav
          className="relative overflow-hidden rounded-full border border-white/15 bg-navy/90 px-2 py-2 shadow-[0_12px_40px_rgba(11,27,51,0.35)] backdrop-blur-xl sm:px-3"
          aria-label="Sticky site navigation"
        >
          {/* Soft accent glow edge */}
          <div
            className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-[#219AD6]/35"
            aria-hidden="true"
          />

          <div className="relative flex items-center justify-between gap-1 sm:justify-center sm:gap-1">
            <ul className="flex flex-1 items-center justify-around gap-0.5 sm:flex-none sm:justify-center sm:gap-1 md:gap-2">
              {NAVIGATION_ITEMS.map((item) => (
                <li key={`dock-${item.href}`}>
                  <Link
                    href={item.href}
                    className="inline-flex whitespace-nowrap rounded-full px-2.5 py-2 text-[10px] font-medium uppercase tracking-wide text-white/80 transition-colors hover:bg-white/10 hover:text-white sm:px-3.5 sm:text-[11px] md:px-4 md:text-xs"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              href="/contact"
              className="ml-1 hidden shrink-0 rounded-full bg-[#219AD6] px-4 py-2 text-[11px] font-medium text-white transition-colors hover:bg-[#1a86bb] sm:inline-flex md:px-5 md:text-xs"
            >
              Get Started
            </Link>
          </div>
        </nav>
      </div>
    </>
  );
};
