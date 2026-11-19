import React from 'react';
import { CITIES } from '@/data/cities';
import { CATEGORIES } from '@/data/categories';
import { MAKERS } from '@/data/makers';
import { CategoryId } from '@/types/domain';
import { formatRupee } from '@/lib/utils';
import { RotateCcw } from 'lucide-react';

export interface FilterState {
  city?: string;
  category?: CategoryId;
  makerId?: string;
  maxPrice?: number;
  minRating?: number;
  sortBy?: 'featured' | 'price_asc' | 'price_desc' | 'rating' | 'newest';
}

export interface FilterSidebarProps {
  filters: FilterState;
  onChange: (next: FilterState) => void;
  onReset: () => void;
  totalResults: number;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  filters,
  onChange,
  onReset,
  totalResults,
}) => {
  return (
    <aside className="w-full space-y-7 text-left text-xs text-ink font-sans">
      
      {/* Top Header */}
      <div className="flex items-center justify-between pb-3 border-b border-hairline">
        <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
          Filters ({totalResults})
        </span>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1 text-[11px] text-muted hover:text-rose-700 transition-colors"
        >
          <RotateCcw className="w-3 h-3" strokeWidth={1.5} />
          <span>Reset</span>
        </button>
      </div>

      {/* City Filter */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h4 className="font-mono text-[11px] uppercase tracking-widest text-muted">
            Artisan Clusters
          </h4>
          <span className="text-[10px] font-mono text-emerald-700 font-medium">Panipat Live</span>
        </div>
        <div className="space-y-1.5 max-h-52 overflow-y-auto pr-1">
          <label className="flex items-center justify-between py-1 cursor-pointer hover:text-accent">
            <span className="flex items-center gap-2">
              <input
                type="radio"
                name="city-filter"
                checked={!filters.city || filters.city === 'all'}
                onChange={() => onChange({ ...filters, city: undefined })}
                className="accent-accent cursor-pointer"
              />
              <span className={!filters.city ? 'font-semibold text-ink' : 'text-muted'}>
                All 8 Clusters (Full Roadmap)
              </span>
            </span>
          </label>
          {CITIES.map((c) => (
            <label key={c.id} className="flex items-center justify-between py-1 cursor-pointer hover:text-accent">
              <span className="flex items-center gap-2">
                <input
                  type="radio"
                  name="city-filter"
                  checked={filters.city === c.id}
                  onChange={() => onChange({ ...filters, city: c.id })}
                  className="accent-accent cursor-pointer"
                />
                <span className={filters.city === c.id ? 'font-semibold text-ink' : 'text-muted'}>
                  {c.name}
                </span>
              </span>
              <span
                className={`text-[9px] font-mono px-1.5 py-0.5 rounded ${
                  c.isLaunchCity
                    ? 'bg-emerald-100 text-emerald-800 font-bold'
                    : c.id === 'jaipur' || c.id === 'moradabad'
                    ? 'bg-amber-100 text-amber-800'
                    : 'bg-stone-100 text-stone-600'
                }`}
              >
                {c.isLaunchCity ? 'Live' : c.id === 'jaipur' || c.id === 'moradabad' ? 'Phase 2' : 'Phase 3'}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Category Filter */}
      <div className="space-y-2.5 border-t border-hairline pt-5">
        <h4 className="font-mono text-[11px] uppercase tracking-widest text-muted">
          Craft Category
        </h4>
        <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
          <label className="flex items-center justify-between py-1 cursor-pointer hover:text-accent">
            <span className="flex items-center gap-2">
              <input
                type="radio"
                name="category-filter"
                checked={!filters.category || (filters.category as string) === 'all'}
                onChange={() => onChange({ ...filters, category: undefined })}
                className="accent-accent cursor-pointer"
              />
              <span className={!filters.category ? 'font-semibold text-ink' : 'text-muted'}>
                All Categories
              </span>
            </span>
          </label>
          {CATEGORIES.map((cat) => (
            <label key={cat.id} className="flex items-center justify-between py-1 cursor-pointer hover:text-accent">
              <span className="flex items-center gap-2">
                <input
                  type="radio"
                  name="category-filter"
                  checked={filters.category === cat.id}
                  onChange={() => onChange({ ...filters, category: cat.id })}
                  className="accent-accent cursor-pointer"
                />
                <span className={filters.category === cat.id ? 'font-semibold text-ink' : 'text-muted'}>
                  {cat.name}
                </span>
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Slider */}
      <div className="space-y-2.5 border-t border-hairline pt-5">
        <div className="flex items-center justify-between">
          <h4 className="font-mono text-[11px] uppercase tracking-widest text-muted">
            Max Price
          </h4>
          <span className="font-mono text-xs font-semibold text-ink">
            {formatRupee(filters.maxPrice || 5000)}
          </span>
        </div>
        <input
          type="range"
          min="400"
          max="5000"
          step="100"
          value={filters.maxPrice || 5000}
          onChange={(e) => onChange({ ...filters, maxPrice: parseInt(e.target.value, 10) })}
          className="w-full accent-accent cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-muted font-mono">
          <span>₹400</span>
          <span>₹2,500</span>
          <span>₹5,000</span>
        </div>
      </div>

      {/* Minimum Rating */}
      <div className="space-y-2.5 border-t border-hairline pt-5">
        <h4 className="font-mono text-[11px] uppercase tracking-widest text-muted">
          Rating
        </h4>
        <div className="space-y-1">
          {[
            { label: 'All Ratings', value: undefined },
            { label: '4.8 ★ & Above (Master Grade)', value: 4.8 },
            { label: '4.5 ★ & Above', value: 4.5 },
          ].map((r) => (
            <button
              key={r.label}
              type="button"
              onClick={() => onChange({ ...filters, minRating: r.value })}
              className={`block w-full text-left py-1 text-xs transition-colors ${
                filters.minRating === r.value ? 'font-semibold text-ink' : 'text-muted hover:text-ink'
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      {/* Maker Filter */}
      <div className="space-y-2.5 border-t border-hairline pt-5">
        <h4 className="font-mono text-[11px] uppercase tracking-widest text-muted">
          Artisan Workshop
        </h4>
        <select
          value={filters.makerId || ''}
          onChange={(e) => onChange({ ...filters, makerId: e.target.value || undefined })}
          className="w-full bg-surface border border-hairline rounded-md px-2.5 py-1.5 text-xs text-ink focus:outline-none focus:border-accent"
        >
          <option value="">All 16 Workshops</option>
          {MAKERS.map((m) => (
            <option key={m.id} value={m.id}>
              {m.brandName} ({m.cityName})
            </option>
          ))}
        </select>
      </div>

    </aside>
  );
};
