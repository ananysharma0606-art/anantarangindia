import React from 'react';
import { cn } from '@/lib/utils';

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'rectangular' | 'circular' | 'text';
}

export const Skeleton: React.FC<SkeletonProps> = ({
  className,
  variant = 'rectangular',
  ...props
}) => {
  return (
    <div
      className={cn(
        'animate-pulse bg-[#EFE9DC] rounded-[3px]',
        variant === 'circular' && 'rounded-full',
        variant === 'text' && 'h-4 w-3/4 rounded-[2px]',
        className
      )}
      {...props}
    />
  );
};
