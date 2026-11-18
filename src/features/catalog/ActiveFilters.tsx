import React from 'react';
import { FilterState } from './FilterSidebar';
import { CITIES } from '@/data/cities';
import { CATEGORIES } from '@/data/categories';
import { MAKERS } from '@/data/makers';
import { formatRupee } from '@/lib/utils';
import { X } from 'lucide-react';

export interface ActiveFiltersProps {
  filters: FilterState;
  onRemove: (key: keyof FilterState) => void;
  onClearAll: () => void;
  searchQuery?: string;
  onClearSearch?: () => void;
}

export const ActiveFilters: React.FC<ActiveFiltersProps> = ({
  filters,
  onRemove,
  onClearAll,
  searchQuery,
  onClearSearch,
}) => {
  const cityName = filters.city ? CITIES.find((c) => c.id === filters.city)?.name : null;
  const categoryName = filters.category
    ? CATEGORIES.find((cat) => cat.id === filters.category)?.name
    : null;
  const makerName = filters.makerId ? MAKERS.find((m) => m.id === filters.makerId)?.brandName : null;

  const hasFilters =
    cityName ||
    categoryName ||
    makerName ||
    (filters.maxPrice && filters.maxPrice < 5000) ||
    filters.minRating ||
    searchQuery;

  if (!hasFilters) return null;

  return (
    <div className="flex flex-wrap items-center gap-2 pt-2 text-xs text-left">
      <span className="text-muted font-mono text-[11px] uppercase tracking-wider mr-1">
        Applied:
      </span>

      {searchQuery && (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-surface border border-hairline rounded-[3px] text-ink">
          <span>Search: &quot;{searchQuery}&quot;</span>
          {onClearSearch && (
            <button type="button" onClick={onClearSearch} className="text-muted hover:text-ink">
              <X className="w-3 h-3" strokeWidth={1.5} />
            </button>
          )}
        </span>
      )}

      {cityName && (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-surface border border-hairline rounded-[3px] text-ink">
          <span>City: {cityName}</span>
          <button type="button" onClick={() => onRemove('city')} className="text-muted hover:text-ink">
            <X className="w-3 h-3" strokeWidth={1.5} />
          </button>
        </span>
      )}

      {categoryName && (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-surface border border-hairline rounded-[3px] text-ink">
          <span>Category: {categoryName}</span>
          <button type="button" onClick={() => onRemove('category')} className="text-muted hover:text-ink">
            <X className="w-3 h-3" strokeWidth={1.5} />
          </button>
        </span>
      )}

      {makerName && (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-surface border border-hairline rounded-[3px] text-ink">
          <span>Maker: {makerName}</span>
          <button type="button" onClick={() => onRemove('makerId')} className="text-muted hover:text-ink">
            <X className="w-3 h-3" strokeWidth={1.5} />
          </button>
        </span>
      )}

      {filters.maxPrice && filters.maxPrice < 5000 && (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-surface border border-hairline rounded-[3px] text-ink">
          <span>Under {formatRupee(filters.maxPrice)}</span>
          <button type="button" onClick={() => onRemove('maxPrice')} className="text-muted hover:text-ink">
            <X className="w-3 h-3" strokeWidth={1.5} />
          </button>
        </span>
      )}

      {filters.minRating && (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-surface border border-hairline rounded-[3px] text-ink">
          <span>{filters.minRating}★+</span>
          <button type="button" onClick={() => onRemove('minRating')} className="text-muted hover:text-ink">
            <X className="w-3 h-3" strokeWidth={1.5} />
          </button>
        </span>
      )}

      <button
        type="button"
        onClick={onClearAll}
        className="text-[11px] font-medium text-rose-700 hover:underline ml-1"
      >
        Clear All
      </button>
    </div>
  );
};
