import React, { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CITIES } from '@/data/cities';
import { PRODUCTS } from '@/data/products';
import { MAKERS } from '@/data/makers';
import { OriginSeal } from '@/components/ui/OriginSeal';
import { ProductCard } from '@/features/catalog/ProductCard';
import { Button } from '@/components/ui/Button';
import { WarpDivider } from '@/components/layout/WarpDivider';
import { SeoHead } from '@/components/common/SeoHead';
import { MapPin, ArrowRight } from 'lucide-react';

export const CityPage: React.FC = () => {
  const { cityId } = useParams<{ cityId: string }>();

  // Find current city or fallback to Panipat
  const city = CITIES.find((c) => c.id.toLowerCase() === (cityId || 'panipat').toLowerCase()) || CITIES[0];

  // City products
  const cityProducts = useMemo(() => {
    return PRODUCTS.filter((p) => p.cityId.toLowerCase() === city.id.toLowerCase());
  }, [city.id]);

  // City makers
  const cityMakers = useMemo(() => {
    return MAKERS.filter((m) => m.cityId.toLowerCase() === city.id.toLowerCase());
  }, [city.id]);

  // City categories & sorting
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'featured' | 'price_asc' | 'price_desc' | 'rating'>('featured');

  // Filtered and sorted products
  const displayedProducts = useMemo(() => {
    let list = [...cityProducts];
    if (selectedCategory !== 'all') {
      list = list.filter((p) => p.category === selectedCategory);
    }
    if (sortBy === 'price_asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price_desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      list.sort((a, b) => b.rating - a.rating);
    } else {
      list.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
    }
    return list;
  }, [cityProducts, selectedCategory, sortBy]);

  return (
    <div className="bg-background min-h-screen text-ink">
      <SeoHead
        title={`${city.name} Crafts & Master Weavers | Anantrang`}
        description={`Direct-from-source authentic ${city.speciality} from ${city.name}, ${city.state}. ${city.narrative}`}
      />

      {/* =========================================================================
          HERO: CITY EMBLEM & HERITAGE
         ========================================================================= */}
      <section
        className="relative border-b border-hairline overflow-hidden"
        style={{
          backgroundColor: city.accentTint ? `${city.accentTint}0D` : '#FFFFFF',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          {/* Breadcrumb */}
          <div className="mb-6 flex items-center gap-2 text-xs text-muted">
            <Link to="/" className="hover:text-ink transition-colors">Home</Link>
            <span>/</span>
            <Link to="/catalog" className="hover:text-ink transition-colors">Cities</Link>
            <span>/</span>
            <span className="text-ink font-medium">{city.name}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left: Narrative & Lineage */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-2">
                <OriginSeal city={city.name} size="md" isLaunchCity={city.isLaunchCity} />
                {city.isLaunchCity && (
                  <span className="px-2.5 py-1 text-xs font-bold uppercase tracking-wider bg-accent text-white rounded">
                    Launch City
                  </span>
                )}
                <span className="text-xs text-muted font-mono">{city.state}</span>
              </div>

              <h1 className="font-serif text-4xl sm:text-6xl font-normal tracking-tight text-ink leading-tight">
                {city.name}
              </h1>

              <p className="text-base sm:text-lg text-accent font-serif italic">
                “{city.speciality}”
              </p>

              <p className="text-sm sm:text-base text-muted max-w-2xl leading-relaxed">
                {city.narrative}
              </p>

              {/* Cluster stats banner */}
              <div className="pt-4 border-t border-hairline/80 grid grid-cols-3 gap-4 max-w-lg text-xs">
                <div>
                  <span className="font-serif text-2xl font-normal text-ink block">
                    {city.stats.weaversOrArtisans}
                  </span>
                  <span className="text-muted">Registered Artisans</span>
                </div>
                <div>
                  <span className="font-serif text-2xl font-normal text-ink block">
                    {city.stats.annualProduction}
                  </span>
                  <span className="text-muted">Annual Craft Output</span>
                </div>
                <div>
                  <span className="font-serif text-2xl font-normal text-emerald-700 block">
                    7% Cap
                  </span>
                  <span className="text-muted">Zero Middleman Audit</span>
                </div>
              </div>
            </div>

            {/* Right: City Hero Image */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden border border-hairline shadow-sm bg-surface">
                <img
                  src={city.heroImage}
                  alt={`${city.name} craft quarter`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white text-xs">
                  <div className="flex items-center gap-1.5 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-highlight" />
                    <span>{city.name} Artisan Belt, {city.state}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <WarpDivider withCenterGlyph />

      {/* =========================================================================
          VERIFIED WORKSHOPS OF THIS CITY
         ========================================================================= */}
      {cityMakers.length > 0 && (
        <section className="py-12 bg-surface border-b border-hairline">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-xs font-semibold text-accent uppercase tracking-wider">
                  Direct Lineages
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl text-ink font-normal mt-0.5">
                  Master Workshops in {city.name}
                </h2>
              </div>
              <span className="text-xs text-muted">
                {cityMakers.length} certified makers
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cityMakers.map((maker) => (
                <div
                  key={maker.id}
                  className="p-5 rounded-lg border border-hairline bg-background flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <img
                        src={maker.avatarUrl}
                        alt={maker.founderName}
                        className="w-12 h-12 rounded-full object-cover border border-hairline shrink-0"
                      />
                      <div>
                        <h4 className="font-serif text-base font-semibold text-ink">
                          {maker.brandName}
                        </h4>
                        <p className="text-xs text-muted">
                          {maker.founderName} • Est. {maker.yearEstablished}
                        </p>
                        <div className="text-[11px] text-accent font-medium mt-0.5">
                          {maker.craftSpeciality}
                        </div>
                      </div>
                    </div>
                    <p className="text-xs text-muted line-clamp-3 leading-relaxed">
                      {maker.bio}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-hairline flex items-center justify-between text-xs">
                    <span className="text-muted">{maker.totalOrdersFulfilled}+ fulfilled</span>
                    <button
                      type="button"
                      onClick={() => {
                        const target = document.getElementById('products-section');
                        if (target) target.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="font-medium text-accent hover:underline flex items-center gap-1"
                    >
                      <span>View Products</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* =========================================================================
          PRODUCT LISTINGS FROM THIS CITY
         ========================================================================= */}
      <section id="products-section" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Category & Sorting Controls */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 pb-4 border-b border-hairline">
          <div>
            <h2 className="font-serif text-2xl text-ink font-normal">
              Direct from {city.name} Looms & Forges
            </h2>
            <p className="text-xs text-muted mt-0.5">
              Showing {displayedProducts.length} certified items with official "Made in {city.name}" seal
            </p>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-3 py-2 text-xs bg-surface border border-hairline rounded text-ink focus:outline-none focus:border-accent"
            >
              <option value="featured">Featured First</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        {displayedProducts.length === 0 ? (
          <div className="py-16 text-center border border-hairline rounded bg-surface">
            <p className="font-serif text-lg text-ink">No items in this category currently</p>
            <p className="text-xs text-muted mt-1">Try resetting the filter to explore all {city.name} products.</p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSelectedCategory('all')}
              className="mt-4"
            >
              Show All {city.name} Products
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        {/* Other Cities Switcher */}
        <div className="mt-20 pt-10 border-t border-hairline">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-serif text-xl text-ink font-normal">
              Explore Other Indian Craft Clusters
            </h3>
            <Link to="/catalog" className="text-xs font-semibold text-accent hover:underline">
              View All 8 Cities
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {CITIES.filter((c) => c.id !== city.id).map((otherCity) => (
              <Link
                key={otherCity.id}
                to={`/city/${otherCity.id}`}
                className="p-3 rounded border border-hairline bg-surface hover:border-accent/40 text-center transition-all group"
              >
                <div className="font-serif text-sm font-medium text-ink group-hover:text-accent">
                  {otherCity.name}
                </div>
                <div className="text-[10px] text-muted truncate mt-0.5">
                  {otherCity.speciality.split('&')[0]}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
