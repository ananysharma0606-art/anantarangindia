import React from 'react';
import { cn } from '@/lib/utils';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'neutral' | 'accent' | 'highlight' | 'outline' | 'success';
  size?: 'sm' | 'md';
}

export const Badge: React.FC<BadgeProps> = ({
  className,
  variant = 'default',
  size = 'md',
  children,
  ...props
}) => {
  const baseStyles =
    'inline-flex items-center font-sans font-medium tracking-wide uppercase transition-colors';

  const variants = {
    default: 'bg-hairline/60 text-ink border border-hairline',
    neutral: 'bg-surface text-muted border border-hairline',
    accent: 'bg-accent text-white border border-accent',
    highlight: 'bg-highlight-subtle text-amber-950 border border-highlight/30 font-semibold',
    outline: 'bg-transparent text-ink border border-hairline',
    success: 'bg-emerald-50 text-emerald-900 border border-emerald-200/80 font-semibold',
  };

  const sizes = {
    sm: 'text-[10px] px-1.5 py-0.5 rounded-[3px] gap-1',
    md: 'text-xs px-2.5 py-1 rounded-[4px] gap-1.5',
  };

  return (
    <span className={cn(baseStyles, variants[variant], sizes[size], className)} {...props}>
      {children}
    </span>
  );
};
