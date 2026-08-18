'use client';

import React, { useState } from 'react';
import Image from 'next/image';

interface SoftImageProps {
  src: string;
  alt: string;
  fill?: boolean;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

/** Image with a soft gray fallback when the asset is missing. */
export const SoftImage: React.FC<SoftImageProps> = ({
  src,
  alt,
  fill = true,
  className = 'object-cover',
  sizes,
  priority,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className="absolute inset-0 bg-gradient-to-br from-slate-100 to-slate-200"
        aria-label={alt}
        role="img"
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      className={className}
      sizes={sizes}
      priority={priority}
      onError={() => setFailed(true)}
    />
  );
};
