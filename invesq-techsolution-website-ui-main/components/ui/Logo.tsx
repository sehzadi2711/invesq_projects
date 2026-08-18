import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

interface LogoProps {
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ className = '' }) => (
  <Link
    href="/"
    className={`inline-flex items-center shrink-0 ${className}`}
    aria-label="InvesQ Home"
  >
    <Image
      src="/assets/logos/logo.png"
      alt="InvesQ"
      width={120}
      height={40}
      priority
      className="h-9 w-auto max-w-[120px] object-contain md:h-10"
    />
  </Link>
);
