'use client';

import React, { useEffect, useState } from 'react';

interface RotatingWordProps {
  words: string[];
  intervalMs?: number;
  className?: string;
}

export const RotatingWord: React.FC<RotatingWordProps> = ({
  words,
  intervalMs = 2600,
  className = '',
}) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (words.length < 2) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % words.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [words.length, intervalMs]);

  return (
    <span className={`relative inline-block align-bottom ${className}`}>
      {/* Longest word reserves the width so the layout never shifts */}
      <span className="invisible" aria-hidden="true">
        {words.reduce((a, b) => (b.length > a.length ? b : a), '')}
      </span>
      <span
        key={words[index]}
        className="absolute inset-0 animate-fade-in-up whitespace-nowrap"
      >
        {words[index]}
      </span>
    </span>
  );
};
