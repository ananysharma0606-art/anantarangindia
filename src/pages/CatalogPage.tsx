import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PRODUCTS } from '@/data/products';
import { FilterSidebar, FilterState } from '@/features/catalog/FilterSidebar';
import { ActiveFilters } from '@/features/catalog/ActiveFilters';
import { ProductCard } from '@/features/catalog/ProductCard';
import { Button } from '@/components/ui/Button';
import { Drawer } from '@/components/ui/Drawer';
import { SeoHead } from '@/components/common/SeoHead';
import { SlidersHorizontal, Search, X } from 'lucide-react';
import { CategoryId } from '@/types/domain';

export const CatalogPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // Mobile filter drawer state
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Initialize filters from URL query parameters
  const [filters, setFilters] = useState<FilterState>(() => {
    return {
      city: searchParams.get('city') || undefined,
      category: (searchParams.get('category') as CategoryId) || undefined,
      makerId: searchParams.get('maker') || undefined,
      maxPrice: searchParams.get('maxPrice') ? Number(searchParams.get('maxPrice')) : undefined,
      minRating: searchParams.get('minRating') ? Number(searchParams.get('minRating')) : undefined,
      sortBy: (searchParams.get('sort') as any) || 'featured',
    };
  });

  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');

  // Synchronize state back to URL
  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.city && filters.city !== 'all') params.set('city', filters.city);
    if (filters.category && (filters.category as string) !== 'all') params.set('category', filters.category);
    if (filters.makerId) params.set('maker', filters.makerId);
    if (filters.maxPrice && filters.maxPrice < 5000) params.set('maxPrice', String(filters.maxPrice));
    if (filters.minRating) params.set('minRating', String(filters.minRating));
    if (filters.sortBy && filters.sortBy !== 'featured') params.set('sort', filters.sortBy);
    if (searchQuery.trim()) params.set('search', searchQuery.trim());

    setSearchParams(params, { replace: true });
  }, [filters, searchQuery, setSearchParams]);

  // Compute filtered & sorted products
  const filteredProducts = useMemo(() => {
    let list = [...PRODUCTS];

    // City
    if (filters.city && filters.city !== 'all') {
      const qCity = filters.city.toLowerCase();
      list = list.filter((p) => p.cityId.toLowerCase() === qCity || p.cityName.toLowerCase() === qCity);
    }

    // Category
    if (filters.category && (filters.category as string) !== 'all') {
      list = list.filter((p) => p.category === filters.category);
    }

    // Maker
    if (filters.makerId) {
      list = list.filter((p) => p.makerId === filters.makerId);
    }

    // Max Price
    if (filters.maxPrice !== undefined && filters.maxPrice < 5000) {
      list = list.filter((p) => p.price <= filters.maxPrice!);
    }

    // Min Rating
    if (filters.minRating !== undefined) {
      list = list.filter((p) => p.rating >= filters.minRating!);
    }

    // Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.cityName.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    // Sorting
    if (filters.sortBy === 'price_asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (filters.sortBy === 'price_desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (filters.sortBy === 'rating') {
      list.sort((a, b) => b.rating - a.rating);
    } else if (filters.sortBy === 'newest') {
      list.sort((a, b) => (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0));
    } else {
      // Featured
      list.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
    }

    return list;
  }, [filters, searchQuery]);

  const handleResetFilters = () => {
    setFilters({
      city: undefined,
      category: undefined,
      makerId: undefined,
      maxPrice: undefined,
      minRating: undefined,
      sortBy: 'featured',
    });
    setSearchQuery('');
  };

  const handleRemoveFilterKey = (key: keyof FilterState) => {
    setFilters((prev) => {
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  return (
    <div className="bg-background min-h-screen text-ink">
      <SeoHead
        title="Artisan Craft Catalog | Anantrang Marketplace"
        description="Explore 84+ authentic origin-sealed handcrafted products direct from master workshops across Panipat, Jaipur, Moradabad, Firozabad, Varanasi, and more."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        {/* Top Header */}
        <div className="mb-6 space-y-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="font-serif text-3xl sm:text-4xl text-ink font-normal">
                Direct-from-Loom Catalog
              </h1>
              <p className="text-xs sm:text-sm text-muted mt-1">
                Authentic handcrafted pieces carrying certified city origin seals. Zero middlemen.
              </p>
            </div>

            {/* Search Input */}
            <div className="w-full md:w-72 relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search weave, craft, city..."
                className="w-full pl-9 pr-8 py-2 text-xs bg-surface border border-hairline rounded text-ink focus:outline-none focus:border-accent"
              />
              <Search className="w-3.5 h-3.5 text-muted absolute left-3 top-3 pointer-events-none" />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-2.5 text-muted hover:text-ink"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Active Filter Chips */}
          <ActiveFilters
            filters={filters}
            onRemove={handleRemoveFilterKey}
            onClearAll={handleResetFilters}
            searchQuery={searchQuery}
            onClearSearch={() => setSearchQuery('')}
          />
        </div>

        {/* Layout: Sidebar + Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Desktop Filter Sidebar */}
          <div className="hidden lg:block lg:col-span-3 sticky top-24">
            <div className="bg-surface p-5 rounded-lg border border-hairline shadow-sm">
              <FilterSidebar
                filters={filters}
                onChange={setFilters}
                onReset={handleResetFilters}
                totalResults={filteredProducts.length}
              />
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-9 space-y-6">
            {/* Toolbar */}
            <div className="flex items-center justify-between py-3 px-4 bg-surface rounded border border-hairline text-xs">
              <div className="flex items-center gap-2">
                <span className="text-muted font-mono">
                  Showing <strong>{filteredProducts.length}</strong> items
                </span>
              </div>

              <div className="flex items-center gap-3">
                {/* Mobile Filter Sheet Button */}
                <button
                  type="button"
                  onClick={() => setIsMobileFilterOpen(true)}
                  className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 border border-hairline rounded bg-surface text-ink text-xs font-medium hover:bg-background"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5 text-accent" />
                  <span>Filters</span>
                </button>

                {/* Sort Dropdown */}
                <div className="flex items-center gap-1.5">
                  <span className="text-muted hidden sm:inline">Sort:</span>
                  <select
                    value={filters.sortBy || 'featured'}
                    onChange={(e) => setFilters((prev) => ({ ...prev, sortBy: e.target.value as any }))}
                    className="px-2.5 py-1.5 bg-background border border-hairline rounded text-xs text-ink focus:outline-none focus:border-accent"
                  >
                    <option value="featured">Featured First</option>
                    <option value="newest">New Arrivals</option>
                    <option value="price_asc">Price: Low to High</option>
                    <option value="price_desc">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Products Grid or Empty State */}
            {filteredProducts.length === 0 ? (
              <div className="py-20 text-center border border-hairline rounded-lg bg-surface space-y-3">
                <p className="font-serif text-2xl text-ink">No handcrafted items match your criteria</p>
                <p className="text-xs text-muted max-w-sm mx-auto">
                  Try adjusting the city, craft category or price filters to discover more master artisan creations.
                </p>
                <Button variant="outline" size="sm" onClick={handleResetFilters} className="mt-2">
                  Clear All Filters
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      <Drawer
        isOpen={isMobileFilterOpen}
        onClose={() => setIsMobileFilterOpen(false)}
        title="Filter Craft Catalog"
        position="left"
        maxWidth="md"
      >
        <div className="py-2">
          <FilterSidebar
            filters={filters}
            onChange={(next) => {
              setFilters(next);
            }}
            onReset={() => {
              handleResetFilters();
              setIsMobileFilterOpen(false);
            }}
            totalResults={filteredProducts.length}
          />
          <div className="mt-6 pt-4 border-t border-hairline">
            <Button
              variant="primary"
              className="w-full"
              onClick={() => setIsMobileFilterOpen(false)}
            >
              Apply Filters ({filteredProducts.length} items)
            </Button>
          </div>
        </div>
      </Drawer>
    </div>
  );
};
