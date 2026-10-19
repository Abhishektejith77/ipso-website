import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'orange' | 'green' | 'neutral' | 'peach';
  className?: string;
  dot?: boolean;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'neutral',
  className = '',
  dot = true,
}) => {
  const variantStyles = {
    orange: 'bg-[#F26522]/10 text-[#F26522] border-[#F26522]/20',
    green: 'bg-[#1E5F2F]/10 text-[#1E5F2F] border-[#1E5F2F]/20',
    peach: 'bg-[#FBC8B4]/25 text-[#F26522] border-[#FBC8B4]/50',
    neutral: 'bg-neutral-100 text-neutral-800 border-neutral-200/80',
  };

  const dotColors = {
    orange: 'bg-[#F26522]',
    green: 'bg-[#1E5F2F]',
    peach: 'bg-[#F58357]',
    neutral: 'bg-neutral-400',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-semibold tracking-wider uppercase border font-technical ${variantStyles[variant]} ${className}`}
    >
      {dot && <span className={`hidden sm:inline-block w-1.5 h-1.5 rounded-xs ${dotColors[variant]} shrink-0`} />}
      <span>{children}</span>
    </span>
  );
};
