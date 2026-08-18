import React from 'react';

interface StatCardProps {
  value: string;
  description: string;
  className?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  value,
  description,
  className = '',
}) => {
  return (
    <div className={`space-y-3 ${className}`}>
      <h3 className="text-3xl md:text-4xl font-semibold text-navy leading-none tracking-tight">
        {value}
      </h3>
      <p className="text-sm text-slate-500 leading-relaxed">
        {description}
      </p>
    </div>
  );
};
