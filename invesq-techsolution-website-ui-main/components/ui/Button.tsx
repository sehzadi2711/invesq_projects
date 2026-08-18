import React from 'react';
import Link from 'next/link';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost' | 'accent';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  onClick?: () => void;
  className?: string;
  external?: boolean;
  disabled?: boolean;
}

const variantStyles = {
  primary:
    'bg-navy text-white hover:bg-navy-light shadow-md shadow-navy/15 hover:shadow-lg hover:shadow-navy/25',
  accent:
    'bg-[#219AD6] text-white hover:bg-[#1a86bb] shadow-md shadow-[#219AD6]/25 hover:shadow-lg hover:shadow-[#219AD6]/35',
  secondary:
    'bg-white text-navy border border-gray-200 hover:bg-gray-50 hover:border-gray-300 shadow-sm',
  ghost: 'bg-transparent text-navy hover:bg-gray-100',
};

const sizeStyles = {
  sm: 'px-5 py-2.5 text-sm',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-3.5 text-base',
};

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  className = '',
  external = false,
  disabled = false,
}) => {
  const baseStyles =
    'inline-flex items-center justify-center rounded-full font-medium transition-all duration-300 ease-out hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#219AD6] focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100';

  const combinedStyles = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  if (href) {
    if (external) {
      return (
        <a href={href} className={combinedStyles} target="_blank" rel="noopener noreferrer">
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={combinedStyles}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={combinedStyles} disabled={disabled}>
      {children}
    </button>
  );
};
