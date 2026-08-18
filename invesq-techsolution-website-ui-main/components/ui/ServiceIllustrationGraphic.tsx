import React from 'react';
import { ServiceIllustration } from '@/lib/types';

interface ServiceIllustrationGraphicProps {
  type: ServiceIllustration;
  className?: string;
}

export const ServiceIllustrationGraphic: React.FC<ServiceIllustrationGraphicProps> = ({
  type,
  className = '',
}) => {
  if (type === 'radar') {
    return (
      <svg className={className} viewBox="0 0 160 100" fill="none" aria-hidden="true">
        <circle cx="80" cy="50" r="42" stroke="#CBD5E1" strokeWidth="1" />
        <circle cx="80" cy="50" r="30" stroke="#CBD5E1" strokeWidth="1" />
        <circle cx="80" cy="50" r="18" stroke="#CBD5E1" strokeWidth="1" />
        <circle cx="80" cy="50" r="8" stroke="#94A3B8" strokeWidth="1" />
        <line x1="80" y1="8" x2="80" y2="92" stroke="#E2E8F0" strokeWidth="1" />
        <line x1="38" y1="50" x2="122" y2="50" stroke="#E2E8F0" strokeWidth="1" />
        <circle cx="98" cy="28" r="3.5" fill="#0B1B33" />
        <circle cx="108" cy="52" r="3" fill="#0B1B33" />
        <circle cx="70" cy="68" r="2.5" fill="#219AD6" />
        <circle cx="58" cy="36" r="2.5" fill="#0B1B33" />
      </svg>
    );
  }

  if (type === 'grid') {
    const cells = Array.from({ length: 20 }, (_, i) => i);
    const filled = new Set([1, 3, 6, 8, 11, 14, 17]);
    return (
      <svg className={className} viewBox="0 0 160 100" fill="none" aria-hidden="true">
        {cells.map((i) => {
          const col = i % 5;
          const row = Math.floor(i / 5);
          const x = 35 + col * 18;
          const y = 14 + row * 18;
          return (
            <rect
              key={i}
              x={x}
              y={y}
              width="14"
              height="14"
              rx="3"
              fill={filled.has(i) ? '#0B1B33' : '#E2E8F0'}
            />
          );
        })}
      </svg>
    );
  }

  if (type === 'ring') {
    return (
      <svg className={className} viewBox="0 0 160 100" fill="none" aria-hidden="true">
        {[18, 24, 30, 36, 42].map((rx, i) => (
          <ellipse
            key={rx}
            cx="80"
            cy="50"
            rx={rx}
            ry={rx * 0.42}
            stroke={i % 2 === 0 ? '#0B1B33' : '#94A3B8'}
            strokeWidth="1.2"
            transform="rotate(-18 80 50)"
          />
        ))}
      </svg>
    );
  }

  return (
    <svg className={className} viewBox="0 0 160 100" fill="none" aria-hidden="true">
      {[20, 32, 44, 56, 68].map((r, i) => (
        <path
          key={r}
          d={`M ${150 - r} 8 A ${r} ${r} 0 0 0 ${150 - r} ${8 + r * 1.6}`}
          stroke={i % 2 === 0 ? '#0B1B33' : '#94A3B8'}
          strokeWidth="1.2"
          fill="none"
        />
      ))}
    </svg>
  );
};
