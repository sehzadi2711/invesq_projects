import React from 'react';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { CurvedArrow } from '@/components/ui/icons/CurvedArrow';
import { SoftImage } from '@/components/ui/SoftImage';
import { SocialIcon } from '@/components/ui/SocialIcon';
import { ABOUT_CONTACT } from '@/lib/about/constants';

export const AboutContactSection: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-white py-14 md:py-20 lg:py-24">
      <Container>
        <div className="grid items-stretch gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-20">
          {/* Left — contact details */}
          <div>
            <div className="mb-5 inline-flex items-center gap-2.5">
              <CurvedArrow className="h-[9px] w-[17px] text-[#219AD6]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#219AD6] md:text-xs">
                {ABOUT_CONTACT.label}
              </span>
            </div>

            <h2 className="font-display text-[1.85rem] font-bold leading-tight text-navy sm:text-3xl md:text-[2.35rem]">
              {ABOUT_CONTACT.headline}
            </h2>

            <div className="mt-10 space-y-7">
              <div>
                <p className="mb-1.5 text-sm text-slate-400">{ABOUT_CONTACT.emailLabel}</p>
                <a
                  href={`mailto:${ABOUT_CONTACT.email}`}
                  className="font-display text-lg font-bold text-navy transition-colors hover:text-[#219AD6] md:text-xl"
                >
                  {ABOUT_CONTACT.email}
                </a>
              </div>

              <div>
                <p className="mb-1.5 text-sm text-slate-400">{ABOUT_CONTACT.phoneLabel}</p>
                <a
                  href={`tel:${ABOUT_CONTACT.phone.replace(/[^\d+]/g, '')}`}
                  className="font-display text-lg font-bold text-navy transition-colors hover:text-[#219AD6] md:text-xl"
                >
                  {ABOUT_CONTACT.phone}
                </a>
              </div>

              <div>
                <p className="mb-1.5 text-sm text-slate-400">{ABOUT_CONTACT.officeLabel}</p>
                <p className="font-display text-lg font-bold text-navy md:text-xl">
                  {ABOUT_CONTACT.office}
                </p>
              </div>
            </div>

            <div className="mt-10">
              <p className="mb-4 text-sm text-slate-400">{ABOUT_CONTACT.followLabel}</p>
              <ul className="flex items-center gap-3">
                {ABOUT_CONTACT.social.map((item) => (
                  <li key={item.network}>
                    <Link
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.label}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white"
                    >
                      <SocialIcon network={item.network} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right — map image placeholder */}
          <div className="relative min-h-[280px] sm:min-h-[360px] lg:min-h-0">
            <div className="absolute inset-0 overflow-hidden rounded-[1.75rem] bg-slate-100 sm:rounded-[2rem]">
              <SoftImage
                src={ABOUT_CONTACT.mapImage}
                alt={ABOUT_CONTACT.mapImageAlt}
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
