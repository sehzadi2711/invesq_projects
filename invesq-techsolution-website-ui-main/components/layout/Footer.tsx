import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { FOOTER_CONTENT } from '@/lib/constants';

export const Footer: React.FC = () => {
  const content = FOOTER_CONTENT;
  const marqueeItems = Array.from({ length: 8 }, (_, i) => i);

  return (
    <footer className="bg-navy text-white">
      {/* Marquee */}
      <div className="overflow-hidden border-b border-white/10 py-4">
        <div className="flex w-max animate-footer-marquee items-center gap-6 whitespace-nowrap">
          {[...marqueeItems, ...marqueeItems].map((item, index) => (
            <React.Fragment key={`${item}-${index}`}>
              <span className="text-sm font-semibold tracking-[0.2em] text-white md:text-base">
                {content.marqueeText}
              </span>
              <span className="inline-block h-2 w-2 rotate-45 bg-[#219AD6]" aria-hidden="true" />
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Main footer */}
      <Container className="py-14 md:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-16">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center" aria-label="InvesQ Home">
              <Image
                src="/assets/logos/footer-logo.svg"
                alt="InvesQ Tech Solution"
                width={160}
                height={48}
                className="h-18 w-auto object-contain md:h-20"
              />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              {content.description}
            </p>

            <div className="mt-6 flex items-center gap-3">
              {content.social.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-500 text-[11px] font-medium text-slate-300 transition-colors hover:border-[#219AD6] hover:text-[#219AD6]"
                >
                  {item.short}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
              Navigation
            </h3>
            <ul className="space-y-3">
              {content.navigation.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-300 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li>
                <a href={`mailto:${content.email}`} className="transition-colors hover:text-white">
                  {content.email}
                </a>
              </li>
              <li>
                <a href={`tel:${content.phone.replace(/\s/g, '')}`} className="transition-colors hover:text-white">
                  {content.phone}
                </a>
              </li>
              <li className="text-slate-400">{content.locations}</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-500">{content.copyright}</p>
          <div className="flex flex-wrap gap-5">
            {content.legal.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs text-slate-500 transition-colors hover:text-slate-300"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
};
