import React from 'react';
import { cn } from '@/lib/utils';

export interface WarpDividerProps {
  className?: string;
  withCenterGlyph?: boolean;
}

export const WarpDivider: React.FC<WarpDividerProps> = ({ className, withCenterGlyph = false }) => {
  return (
    <div className={cn('relative w-full my-8 flex items-center', className)}>
      <div className="warp-thread-divider flex-1" />
      {withCenterGlyph && (
        <div className="px-3 text-muted/60 text-[11px] font-serif italic tracking-widest select-none">
          ✦
        </div>
      )}
      {withCenterGlyph && <div className="warp-thread-divider flex-1" />}
    </div>
  );
};
