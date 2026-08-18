import React from 'react';

interface SectionLabelProps {
  children: React.ReactNode;
  icon?: React.ReactNode;
  className?: string;
}

export const SectionLabel: React.FC<SectionLabelProps> = ({
  children,
  icon,
  className = '',
}) => {
  return (
    <div
      className={`inline-flex items-center gap-2 text-sm font-semibold tracking-wider text-blue-600 uppercase mb-4 ${className}`}
    >
      {icon && <span className="text-blue-500">{icon}</span>}
      <span>{children}</span>
    </div>
  );
};
