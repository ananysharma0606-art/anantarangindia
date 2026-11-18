import React from 'react';
import { Variant } from '@/types/domain';
import { formatRupee } from '@/lib/utils';

export interface VariantSelectorProps {
  variants: Variant[];
  selectedVariantId?: string;
  onSelectVariant: (variantId: string) => void;
  colors?: string[];
  selectedColor?: string;
  onSelectColor?: (color: string) => void;
}

export const VariantSelector: React.FC<VariantSelectorProps> = ({
  variants,
  selectedVariantId,
  onSelectVariant,
  colors,
  selectedColor,
  onSelectColor,
}) => {
  return (
    <div className="space-y-4 text-left">
      {/* Color selection if available */}
      {colors && colors.length > 0 && onSelectColor && (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-mono uppercase tracking-wider text-muted text-[11px]">
              Craft Color
            </span>
            <span className="font-medium text-ink">{selectedColor || colors[0]}</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {colors.map((c) => {
              const isSelected = (selectedColor || colors[0]) === c;
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => onSelectColor(c)}
                  className={`px-3 py-1.5 rounded-[3px] border text-xs font-sans transition-all ${
                    isSelected
                      ? 'border-accent bg-accent-subtle text-accent font-semibold'
                      : 'border-hairline bg-surface text-ink hover:border-muted/40'
                  }`}
                >
                  {c}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Variant / Size selection */}
      {variants.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-mono uppercase tracking-wider text-muted text-[11px]">
              Size / Dimensions
            </span>
            <span className="text-muted text-[11px]">Direct Loom Sizing</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {variants.map((v) => {
              const isSelected = selectedVariantId === v.id;
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => onSelectVariant(v.id)}
                  className={`p-3 rounded-[3px] border text-left flex items-center justify-between transition-all ${
                    isSelected
                      ? 'border-accent bg-accent-subtle/50 text-ink'
                      : 'border-hairline bg-surface text-muted hover:border-muted/40 hover:text-ink'
                  }`}
                >
                  <div>
                    <span className="block font-medium text-xs text-ink">{v.label}</span>
                    <span className="text-[10px] text-muted font-mono">{v.sku}</span>
                  </div>
                  <div className="text-right">
                    <span className="font-sans font-semibold text-xs text-ink block">
                      {formatRupee(v.price)}
                    </span>
                    {v.mrp > v.price && (
                      <span className="text-[10px] text-muted/60 line-through">
                        {formatRupee(v.mrp)}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
