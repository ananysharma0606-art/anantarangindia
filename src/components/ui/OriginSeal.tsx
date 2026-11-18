import React from 'react';
import { cn } from '@/lib/utils';
import { ShieldCheck } from 'lucide-react';

export interface OriginSealProps extends React.HTMLAttributes<HTMLDivElement> {
  city: string;
  makerBrand?: string;
  isLaunchCity?: boolean;
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
  variant?: 'badge' | 'stamp' | 'wax';
}

const HINDI_CITY_MAP: Record<string, string> = {
  panipat: 'पानीपत',
  jaipur: 'जयपुर',
  moradabad: 'मुरादाबाद',
  firozabad: 'फिरोज़ाबाद',
  varanasi: 'वाराणसी',
  ludhiana: 'लुधियाना',
  kanpur: 'कानपुर',
  saharanpur: 'सहारनपुर',
};

export const OriginSeal: React.FC<OriginSealProps> = ({
  city,
  makerBrand,
  isLaunchCity = false,
  size = 'md',
  showIcon = true,
  variant = 'badge',
  className,
  ...props
}) => {
  const cleanCity = city.toLowerCase();
  const isPanipat = cleanCity === 'panipat' || isLaunchCity;
  const hindiName = HINDI_CITY_MAP[cleanCity];

  const sizeClasses = {
    sm: 'text-[10px] px-2 py-0.5 gap-1',
    md: 'text-[11px] px-2.5 py-1 gap-1.5',
    lg: 'text-xs px-3 py-1.5 gap-2',
  };

  if (variant === 'stamp') {
    return (
      <div
        className={cn(
          'inline-flex items-center gap-2 border border-dashed border-[#C7B299] bg-[#FBF7F0] px-2.5 py-1 rounded text-ink select-none shadow-[inset_0_0_0_1px_rgba(199,178,153,0.3)]',
          className
        )}
        title={`Geographical Origin Certified: ${city}`}
        {...props}
      >
        <div className="w-2 h-2 rounded-full bg-accent/70" />
        <div className="flex flex-col text-left leading-none">
          <span className="font-mono text-[9px] uppercase tracking-widest text-muted">
            Origin Certified
          </span>
          <span className="font-serif text-xs font-semibold text-ink mt-0.5">
            Made in {city} {hindiName && <span className="font-normal text-muted/80 text-[10px]">({hindiName})</span>}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'inline-flex items-center font-sans tracking-wide uppercase transition-all select-none',
        'border border-hairline rounded-[3px] bg-[#FAF7F0] text-ink',
        isPanipat && 'border-[#D4BFA7] bg-[#F8F2EA] text-[#5C3217] shadow-sm',
        sizeClasses[size],
        className
      )}
      title={`Certified Origin: Handcrafted in ${city}, India`}
      {...props}
    >
      {showIcon && (
        <ShieldCheck
          className={cn(
            'w-3.5 h-3.5 shrink-0',
            isPanipat ? 'text-amber-800' : 'text-accent'
          )}
          strokeWidth={1.5}
        />
      )}
      <span className="font-semibold tracking-wider">Made in {city}</span>
      {hindiName && (
        <span className="text-[10px] text-muted/70 font-serif lowercase tracking-normal">
          • {hindiName}
        </span>
      )}
      {isPanipat && !hindiName && (
        <span className="text-[9px] font-normal tracking-normal text-muted lowercase">
          • launch cluster
        </span>
      )}
      {makerBrand && (
        <>
          <span className="text-muted/40 font-light">|</span>
          <span className="font-medium text-muted lowercase tracking-normal truncate max-w-[120px]">
            {makerBrand}
          </span>
        </>
      )}
    </div>
  );
};
