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
import { MapPin, ArrowRight, Bell, Sparkles, CheckCircle2 } from 'lucide-react';
import { useToast } from '@/components/ui/Toast';

export const CityPage: React.FC = () => {
  const { cityId } = useParams<{ cityId: string }>();
  const { showToast } = useToast();
  const [waitlistEmail, setWaitlistEmail] = useState('');
  const [waitlistSubmitted, setWaitlistSubmitted] = useState(false);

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
                {city.isLaunchCity ? (
                  <span className="px-2.5 py-1 text-xs font-bold uppercase tracking-wider bg-emerald-800 text-white rounded">
                    Phase 1 • Live Beachhead
                  </span>
                ) : (
                  <span className="px-2.5 py-1 text-xs font-bold uppercase tracking-wider bg-amber-800 text-white rounded">
                    {city.rolloutBadge || 'Phase 2 • Pipeline'}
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

              {/* Wedge Strategy Notice */}
              {city.isLaunchCity ? (
                <div className="p-4 rounded-xl bg-emerald-50/80 border border-emerald-200/90 text-xs space-y-2">
                  <div className="flex items-center gap-2 text-emerald-950 font-bold">
                    <Sparkles className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>Active Day 1 Launch Hub • Direct Sourcing Live</span>
                  </div>
                  <p className="text-emerald-900 leading-relaxed text-[11px]">
                    Panipat is our operational wedge: 26 certified home living products—400 TC bedsheets, cloud-soft comforters, AC dohars, heavy sofa slipcovers, waffle bath towels, and circular recycled-wool blankets—are actively fulfilled direct from weavers with zero middleman markup.
                  </p>
                  <div className="flex items-center gap-3 pt-1 text-[11px] font-mono text-emerald-900">
                    <span className="font-semibold">✓ Retail Home Orders</span>
                    <span>•</span>
                    <span className="font-semibold">✓ Wholesale B2B Mill Rates (15+ pcs)</span>
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-xl bg-amber-50/80 border border-amber-200/90 text-xs space-y-2.5">
                  <div className="flex items-center gap-2 text-amber-950 font-bold">
                    <MapPin className="w-4 h-4 text-amber-700 shrink-0" />
                    <span>Expansion Roadmap • {city.rolloutPhase || 'Phase 2 / Phase 3 Onboarding'}</span>
                  </div>
                  <p className="text-amber-900 leading-relaxed text-[11px]">
                    Under our focused cluster rollout, Panipat is our active live fulfillment cluster. The {city.name} artisan guild is currently undergoing digital catalog onboarding and quality verification. Below is our prototype showcase for investor and customer evaluation.
                  </p>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (waitlistEmail.trim()) {
                        setWaitlistSubmitted(true);
                        showToast(`Joined ${city.name} Launch Waitlist!`, 'You will receive priority access when this cluster goes live.', 'success');
                      }
                    }}
                    className="flex items-center gap-2 pt-1"
                  >
                    <input
                      type="email"
                      required
                      placeholder={`Enter email for ${city.name} launch drop...`}
                      value={waitlistEmail}
                      onChange={(e) => setWaitlistEmail(e.target.value)}
                      disabled={waitlistSubmitted}
                      className="px-3 py-1.5 text-xs bg-surface border border-hairline rounded text-ink focus:outline-none focus:border-accent flex-1 max-w-xs"
                    />
                    <button
                      type="submit"
                      disabled={waitlistSubmitted}
                      className="px-3.5 py-1.5 text-xs bg-amber-800 text-white rounded font-medium hover:bg-amber-900 transition-colors shrink-0 flex items-center gap-1 shadow-sm"
                    >
                      {waitlistSubmitted ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Subscribed</span>
                        </>
                      ) : (
                        <>
                          <Bell className="w-3.5 h-3.5" />
                          <span>Get Priority Access</span>
                        </>
                      )}
                    </button>
                  </form>
                </div>
              )}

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
            <h2 className="font-serif text-2xl text-ink font-normal flex items-center gap-2">
              <span>{city.isLaunchCity ? 'Direct from Panipat Looms' : `${city.name} Guild Pilot Catalog`}</span>
              <span
                className={`text-xs font-mono px-2 py-0.5 rounded border ${
                  city.isLaunchCity
                    ? 'bg-emerald-100 text-emerald-800 border-emerald-200 font-bold'
                    : 'bg-amber-100 text-amber-800 border-amber-200 font-medium'
                }`}
              >
                {city.isLaunchCity ? '🟢 Live Beachhead' : `🟡 ${city.rolloutPhase || 'Phase 2 Preview'}`}
              </span>
            </h2>
            <p className="text-xs text-muted mt-0.5">
              {city.isLaunchCity
                ? `Showing ${displayedProducts.length} certified home living items ready for immediate dispatch. Bedsheets, comforters, blankets, mats, sofa covers & recycled textiles.`
                : `Showing ${displayedProducts.length} certified sample pieces curated for investor prototype review. Direct commercial dispatch opens in ${city.rolloutPhase || 'Phase 2'}.`}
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
                className="p-3 rounded border border-hairline bg-surface hover:border-accent/40 text-center transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="font-serif text-sm font-medium text-ink group-hover:text-accent">
                    {otherCity.name}
                  </div>
                  <div className="text-[10px] text-muted truncate mt-0.5">
                    {otherCity.speciality.split('&')[0]}
                  </div>
                </div>
                <div className="mt-2">
                  <span
                    className={`inline-block text-[9px] font-mono px-1.5 py-0.5 rounded ${
                      otherCity.isLaunchCity
                        ? 'bg-emerald-100 text-emerald-800 font-bold'
                        : otherCity.id === 'jaipur' || otherCity.id === 'moradabad'
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-stone-100 text-stone-600'
                    }`}
                  >
                    {otherCity.isLaunchCity ? '🟢 Live' : otherCity.id === 'jaipur' || otherCity.id === 'moradabad' ? '🟡 Phase 2' : '⚪ Phase 3'}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
