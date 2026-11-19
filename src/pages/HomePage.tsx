import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  MapPin,
  TrendingDown,
  Coins,
  BadgeCheck,
  ChevronRight,
  Star,
  ShieldCheck,
  HeartHandshake,
  Award,
  Building2,
  Package,
  Truck,
} from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { OriginSeal } from '@/components/ui/OriginSeal';
import { WarpDivider } from '@/components/layout/WarpDivider';
import { ProductCard } from '@/features/catalog/ProductCard';
import { CategoryOriginBar } from '@/components/layout/CategoryOriginBar';
import { BulkQuoteModal } from '@/features/wholesale/BulkQuoteModal';
import { CITIES } from '@/data/cities';
import { PRODUCTS } from '@/data/products';
import { MAKERS } from '@/data/makers';
import { formatRupee } from '@/lib/utils';
import { calculateCommissionBreakdown } from '@/lib/commission';
import { SeoHead } from '@/components/common/SeoHead';

export const HomePage: React.FC = () => {
  // State for interactive city passport
  const [activeCityId, setActiveCityId] = useState<string>('panipat');
  const activeCity = CITIES.find((c) => c.id === activeCityId) || CITIES[0];

  // State for wholesale quote modal
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);

  // State for interactive Middleman vs Anantrang price slicer
  const [retailProductPrice, setRetailProductPrice] = useState<number>(2400);

  // Computed comparison metrics
  const middlemanWeaverShare = Math.round(retailProductPrice * 0.18);
  const middlemanBrokers = Math.round(retailProductPrice * 0.35);
  const middlemanRetailMarkup = retailProductPrice - middlemanWeaverShare - middlemanBrokers;

  // Anantrang direct model
  const anantrangDirectPrice = Math.round(retailProductPrice * 0.58);
  const anantrangSplit = calculateCommissionBreakdown(anantrangDirectPrice);
  const buyerSavings = retailProductPrice - anantrangDirectPrice;
  const artisanIncomeMultiplier = (anantrangSplit.makerPayout / middlemanWeaverShare).toFixed(1);

  // Products filtered by selected passport city
  const cityFilteredProducts = PRODUCTS.filter((p) => p.cityId === activeCityId).slice(0, 4);

  // Featured sections
  const trendingFinds = PRODUCTS.filter((p) => p.isFeatured).slice(0, 8);

  // Featured Maker Workshop (Shiva Handloom Creations)
  const featuredMaker = MAKERS.find((m) => m.id === 'shiva_creations') || MAKERS[0];
  const featuredMakerProducts = PRODUCTS.filter((p) => p.makerId === featuredMaker.id).slice(0, 4);

  return (
    <div className="bg-background min-h-screen text-ink khadi-texture">
      <SeoHead
        title="Anantrang (अनंतरंग) | Handcrafted Indian Marketplace • Direct from Makers"
        description="Discover one-of-a-kind handcrafted finds direct from India's master weavers and artisan workshops. Every item origin-sealed with a transparent 7% platform fee."
      />

      {/* =========================================================================
          TOP ETSY-STYLE CIRCULAR CATEGORY & ORIGIN CITY DISCOVERY BAR
         ========================================================================= */}
      <CategoryOriginBar />

      {/* =========================================================================
          SECTION 1: ETSY-STYLE HERO EDITORS' PICKS BENTO
          Warm, high-photography greeting with curated seasonal collections
         ========================================================================= */}
      <section className="py-8 sm:py-12 border-b border-hairline bg-surface/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-accent uppercase tracking-wider mb-2">
                <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-mono text-[11px] font-bold border border-emerald-300">
                  Phase 1 Launch • Panipat Hub (26 Products Live)
                </span>
                <span className="text-muted hidden sm:inline">•</span>
                <span className="text-muted hidden sm:inline">Loom-Direct Home Living</span>
              </div>
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-ink tracking-tight leading-[1.08]">
                Loom-direct home linen &amp; decor. <br className="hidden sm:inline" />
                Zero middleman markup.
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-muted max-w-md leading-relaxed">
              Why pay 300% mall markups? We connect you directly to master weaving workshops in <strong>Panipat—India&apos;s textile capital</strong>. 400 TC combed cotton bedsheets, comforters, circular recycled-wool blankets, and heavy sofa covers—certified with audited origin seals.
            </p>
          </div>

          {/* 3 Quick Proof Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6 pt-1">
            <div className="p-3 rounded-lg bg-surface border border-hairline flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0 font-bold text-xs font-mono">
                %
              </div>
              <div>
                <div className="text-xs font-semibold text-ink">40%–50% Mill Savings</div>
                <div className="text-[11px] text-muted">Direct weaver floor prices, no mall markup</div>
              </div>
            </div>
            <div className="p-3 rounded-lg bg-surface border border-hairline flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-accent/10 text-accent flex items-center justify-center shrink-0 font-bold text-xs font-mono">
                GI
              </div>
              <div>
                <div className="text-xs font-semibold text-ink">Audited Cluster Origin</div>
                <div className="text-[11px] text-muted">100% Panipat combed cotton, no Surat powerloom fakes</div>
              </div>
            </div>
            <div className="p-3 rounded-lg bg-surface border border-hairline flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-900 flex items-center justify-center shrink-0 font-bold text-xs font-mono">
                ₹
              </div>
              <div>
                <div className="text-xs font-semibold text-ink">93% Settled to Weavers</div>
                <div className="text-[11px] text-muted">Capped 7% fee, direct NEFT in 48 hours</div>
              </div>
            </div>
          </div>

          {/* Curated 3-Tile Editors' Bento */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {/* Tile 1: Panipat Launch City Flagship (Wide) */}
            <Link
              to="/city/panipat"
              className="md:col-span-6 relative rounded-xl overflow-hidden aspect-[16/10] md:aspect-auto md:min-h-[380px] border border-hairline shadow-sm group block"
            >
              <img
                src="https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=1200&q=80"
                alt="Panipat Handloom Bedding"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/35 to-transparent" />

              <div className="absolute top-4 left-4 flex items-center gap-2">
                <OriginSeal city="Panipat" isLaunchCity size="sm" />
                <span className="px-2.5 py-0.5 rounded text-[10px] font-mono uppercase bg-emerald-600 text-white font-bold">
                  Phase 1 Live Cluster
                </span>
              </div>

              <div className="absolute bottom-5 left-5 right-5 text-white space-y-1.5">
                <span className="text-[11px] font-mono tracking-wider uppercase opacity-85">
                  Launch Cluster • 30,000 Looms • 26 Products Live
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-medium leading-snug">
                  The Panipat Luxury Bedding &amp; Living Collection
                </h3>
                <p className="text-xs text-white/80 line-clamp-2">
                  400 TC combed cotton sateen sheets, AC dohars, heavy sofa covers, and honeycomb waffle towels direct from the loom.
                </p>
                <div className="pt-2 flex items-center gap-1.5 text-xs font-semibold text-highlight">
                  <span>Explore Panipat Living Collection</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>

            {/* Tile 2: Panipat Circular Upcycled Textiles & Blankets */}
            <Link
              to="/catalog?category=blankets"
              className="md:col-span-3 relative rounded-xl overflow-hidden aspect-[4/5] border border-hairline shadow-sm group block"
            >
              <img
                src="https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=800&q=80"
                alt="Panipat Recycled Wool Blankets"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/85 via-dark/25 to-transparent" />

              <div className="absolute top-3 left-3">
                <span className="px-2 py-0.5 rounded text-[9px] font-mono uppercase bg-accent text-white font-bold">
                  Circular Craft
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                <span className="text-[10px] font-mono uppercase opacity-80">Upcycled Wool Capital</span>
                <h4 className="font-serif text-lg font-medium">Recycled Wool Blankets &amp; Throws</h4>
                <p className="text-[11px] text-white/80">From ₹899 • Sustainable circular yarn spinning</p>
              </div>
            </Link>

            {/* Tile 3: Roadmap Expansion Preview (Jaipur & Moradabad) */}
            <div className="md:col-span-3 flex flex-col gap-5">
              <Link
                to="/city/jaipur"
                className="relative flex-1 rounded-xl overflow-hidden border border-hairline shadow-sm group block min-h-[175px]"
              >
                <img
                  src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80"
                  alt="Jaipur Blockprints"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent" />
                <div className="absolute top-2.5 left-2.5">
                  <span className="px-1.5 py-0.5 rounded text-[9px] font-mono uppercase bg-amber-600 text-white font-bold">
                    Phase 2 • Onboarding
                  </span>
                </div>
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <h4 className="font-serif text-base font-medium">Jaipur Sanganeri Blockprints</h4>
                  <span className="text-[10px] text-highlight font-medium">Chippa Guild • Drop Preview</span>
                </div>
              </Link>

              <Link
                to="/city/moradabad"
                className="relative flex-1 rounded-xl overflow-hidden border border-hairline shadow-sm group block min-h-[175px]"
              >
                <img
                  src="https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=800&q=80"
                  alt="Moradabad Brassware"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-transparent to-transparent" />
                <div className="absolute top-2.5 left-2.5">
                  <span className="px-1.5 py-0.5 rounded text-[9px] font-mono uppercase bg-amber-600 text-white font-bold">
                    Phase 2 • Quality Audit
                  </span>
                </div>
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <h4 className="font-serif text-base font-medium">Moradabad Chiseled Brass</h4>
                  <span className="text-[10px] text-highlight font-medium">Peetal Nagari • Drop Preview</span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: POPULAR HANDMADE FINDS RIGHT NOW (Etsy-Style Grid)
         ========================================================================= */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl text-ink font-normal">
              Popular Handmade Finds Right Now
            </h2>
            <p className="text-xs text-muted mt-0.5">
              Loved by homes across India • Shipped directly from artisan workshops
            </p>
          </div>
          <Link
            to="/catalog"
            className="text-xs font-semibold text-accent hover:underline flex items-center gap-1"
          >
            <span>See all 84 items</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {trendingFinds.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <WarpDivider withCenterGlyph />

      {/* =========================================================================
          SECTION 3: ETSY-STYLE SHOP SPOTLIGHT (Meet Shiva Handloom, Panipat)
          Direct artisan workshop showcase with bio and 4 products side-by-side
         ========================================================================= */}
      <section className="py-16 bg-surface border-y border-hairline">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-hairline">
            <div>
              <span className="text-[11px] font-semibold text-accent uppercase tracking-wider block">
                Artisan Workshop Spotlight
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-ink font-normal mt-0.5">
                Shop directly from Shiva Handloom Creations
              </h2>
            </div>
            <Link
              to={`/catalog?maker=${featuredMaker.id}`}
              className="text-xs font-semibold text-accent hover:underline flex items-center gap-1"
            >
              <span>Visit Full Workshop</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Maker Profile Box */}
            <div className="lg:col-span-4 p-6 rounded-xl border border-hairline bg-background space-y-4 shadow-sm">
              <div className="flex items-start gap-3.5">
                <img
                  src={featuredMaker.avatarUrl}
                  alt={featuredMaker.founderName}
                  className="w-16 h-16 rounded-full object-cover border-2 border-hairline shadow-sm shrink-0"
                />
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5">
                    <OriginSeal city={featuredMaker.cityName} size="sm" isLaunchCity />
                  </div>
                  <h3 className="font-serif text-lg font-semibold text-ink leading-tight">
                    {featuredMaker.brandName}
                  </h3>
                  <p className="text-xs text-muted">
                    Lead: <strong>{featuredMaker.founderName}</strong> • {new Date().getFullYear() - featuredMaker.yearEstablished} yrs on the loom
                  </p>
                </div>
              </div>

              <p className="text-xs text-muted leading-relaxed">
                {featuredMaker.bio}
              </p>

              <div className="pt-3 border-t border-hairline space-y-2 text-xs">
                <div className="flex items-center justify-between text-ink">
                  <span className="text-muted">Artisan Rating:</span>
                  <div className="flex items-center gap-1 text-highlight font-semibold">
                    <Star className="w-3.5 h-3.5 fill-highlight" />
                    <span>{featuredMaker.rating.toFixed(1)} (3,420+ fulfilled)</span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-ink">
                  <span className="text-muted">Cluster:</span>
                  <span>Old Tehsil Handloom Belt, Panipat</span>
                </div>
                <div className="flex items-center justify-between text-emerald-700 font-medium">
                  <span>Direct Compensation:</span>
                  <span>93% Remitted via NEFT</span>
                </div>
              </div>

              <div className="pt-2">
                <Link to={`/catalog?maker=${featuredMaker.id}`} className="block">
                  <Button variant="outline" size="sm" className="w-full">
                    View All {featuredMaker.brandName} Items
                  </Button>
                </Link>
              </div>
            </div>

            {/* 4 Products from this Maker */}
            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {featuredMakerProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <WarpDivider withCenterGlyph />

      {/* =========================================================================
          SECTION 4: UNIVERSITY PITCH SHOWSTOPPER — INTERACTIVE PRICE SLICER
         ========================================================================= */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/30 bg-accent/5 text-accent text-xs font-semibold uppercase tracking-wider">
            <Coins className="w-3.5 h-3.5" />
            <span>Economic Transparency Thesis</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-ink tracking-tight">
            The Middleman Markup vs. Anantrang Slicer
          </h2>
          <p className="text-sm text-muted">
            Drag the slider to test any retail showroom price. See how traditional commerce starves the weaver while Anantrang pays 3.5× higher income at 42% lower cost to the buyer.
          </p>
        </div>

        {/* Interactive Comparison Card */}
        <div className="bg-surface rounded-xl border border-hairline p-6 sm:p-10 shadow-sm max-w-4xl mx-auto space-y-8">
          {/* Slider Control */}
          <div className="space-y-3 bg-background p-5 rounded-lg border border-hairline">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold uppercase tracking-wider text-muted">
                Select Retail Mall Bedding Price:
              </span>
              <span className="font-serif text-2xl font-semibold text-ink">
                {formatRupee(retailProductPrice)}
              </span>
            </div>
            <input
              type="range"
              min="1000"
              max="5000"
              step="100"
              value={retailProductPrice}
              onChange={(e) => setRetailProductPrice(Number(e.target.value))}
              className="w-full accent-accent cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-muted">
              <span>Budget Mall Sheet (₹1,000)</span>
              <span>Luxury Showroom Jacquard (₹5,000)</span>
            </div>
          </div>

          {/* Two-Column Side-by-Side Model Comparison */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {/* Traditional Retail Model */}
            <div className="p-6 rounded-lg border border-rose-200 bg-rose-50/30 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-rose-800">
                    Traditional Retail System
                  </span>
                  <span className="text-xs font-mono bg-rose-100 text-rose-800 px-2 py-0.5 rounded">
                    Middlemen Heavy
                  </span>
                </div>
                <div className="font-serif text-3xl font-semibold text-ink">
                  {formatRupee(retailProductPrice)}
                </div>
                <p className="text-xs text-muted">
                  Buyer pays hefty margins for mall showroom air conditioning, multiple wholesale tiers, and private-label rebadging.
                </p>

                <div className="space-y-2 pt-2 text-xs">
                  <div className="flex justify-between py-1 border-b border-rose-100">
                    <span className="text-muted">Master Weaver Receives (18%):</span>
                    <strong className="text-ink">{formatRupee(middlemanWeaverShare)}</strong>
                  </div>
                  <div className="flex justify-between py-1 border-b border-rose-100 text-rose-800">
                    <span>Wholesalers &amp; Brokers (35%):</span>
                    <span>+{formatRupee(middlemanBrokers)}</span>
                  </div>
                  <div className="flex justify-between py-1 text-rose-900">
                    <span>Mall Showroom Markup (47%):</span>
                    <span>+{formatRupee(middlemanRetailMarkup)}</span>
                  </div>
                </div>
              </div>

              <div className="p-3 rounded bg-rose-100/60 text-[11px] text-rose-900 flex items-center gap-2">
                <TrendingDown className="w-4 h-4 shrink-0 text-rose-700" />
                <span>Weaver gets barely 18% of what you spend.</span>
              </div>
            </div>

            {/* Anantrang Direct 7% Model */}
            <div className="p-6 rounded-lg border-2 border-accent bg-accent/5 flex flex-col justify-between space-y-5 shadow-sm">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-accent">
                    Anantrang Direct Model
                  </span>
                  <span className="text-xs font-mono bg-accent text-white px-2 py-0.5 rounded">
                    Audited 7% Cap
                  </span>
                </div>
                <div className="flex items-baseline gap-3">
                  <span className="font-serif text-3xl font-bold text-ink">
                    {formatRupee(anantrangDirectPrice)}
                  </span>
                  <span className="text-xs font-semibold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
                    Save {formatRupee(buyerSavings)} (42% Less)
                  </span>
                </div>
                <p className="text-xs text-muted">
                  Direct artisan listing with Panipat origin seal. No middlemen markups.
                </p>

                <div className="space-y-2 pt-2 text-xs">
                  <div className="flex justify-between py-1 border-b border-accent/20 text-emerald-800">
                    <span className="font-medium">Direct Artisan Payout (93%):</span>
                    <strong className="text-base font-serif font-bold text-emerald-700">{formatRupee(anantrangSplit.makerPayout)}</strong>
                  </div>
                  <div className="flex justify-between py-1 border-b border-accent/20 text-accent">
                    <span>Anantrang Platform Fee (7%):</span>
                    <span>{formatRupee(anantrangSplit.commissionAmount)}</span>
                  </div>
                  <div className="flex justify-between py-1 text-muted">
                    <span>Direct Cluster Delivery:</span>
                    <span className="text-emerald-700 font-semibold uppercase">Free</span>
                  </div>
                </div>
              </div>

              <div className="p-3 rounded bg-emerald-100/80 border border-emerald-300 text-[11px] text-emerald-950 flex items-center gap-2">
                <BadgeCheck className="w-5 h-5 shrink-0 text-emerald-700" />
                <span>
                  Artisan earns <strong>{artisanIncomeMultiplier}× more</strong> than from a wholesale trader, while you pay <strong>42% less</strong>!
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <WarpDivider withCenterGlyph />

      {/* =========================================================================
          SECTION 5: THE STRATEGIC CLUSTER EXPANSION ROADMAP
          Investor Positioning: Win Panipat Home Living First, Then Expand
         ========================================================================= */}
      <section className="py-20 bg-surface border-y border-hairline">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent mb-2">
                <MapPin className="w-3.5 h-3.5" />
                <span>Strategic Cluster Rollout Strategy</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl font-normal text-ink tracking-tight">
                Our National Expansion Roadmap
              </h2>
            </div>
            <p className="text-sm text-muted max-w-md">
              We prove unit economics and supply density in <strong>Panipat first (Phase 1 • 26 Products Live)</strong>, before plugging subsequent craft hubs into our direct-sourcing pipeline.
            </p>
          </div>

          {/* City Selector Buttons with Rollout Status */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {CITIES.map((c) => {
              const isActive = c.id === activeCityId;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setActiveCityId(c.id)}
                  className={`px-4 py-2.5 rounded-full text-xs font-medium whitespace-nowrap transition-all flex items-center gap-2 ${
                    isActive
                      ? 'bg-ink text-background shadow-sm ring-1 ring-ink'
                      : 'bg-background hover:bg-surface border border-hairline text-ink'
                  }`}
                >
                  <span className="font-serif text-sm">{c.name}</span>
                  {c.isLaunchCity ? (
                    <span className="px-2 py-0.5 rounded-full text-[9px] font-mono uppercase bg-emerald-600 text-white font-bold">
                      Phase 1 Live
                    </span>
                  ) : (
                    <span className="px-1.5 py-0.5 rounded text-[9px] font-mono text-muted bg-stone-100 border border-hairline">
                      {c.rolloutBadge || 'Phase 2/3'}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Active City Feature Banner */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCity.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="p-6 sm:p-8 rounded-xl border border-hairline bg-background grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-8 space-y-4">
                <div className="flex items-center gap-2 flex-wrap">
                  <OriginSeal city={activeCity.name} isLaunchCity={activeCity.isLaunchCity} size="md" />
                  <span className="text-xs text-muted font-mono">{activeCity.state}</span>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold uppercase ${
                    activeCity.isLaunchCity
                      ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                      : 'bg-amber-100 text-amber-900 border border-amber-300'
                  }`}>
                    {activeCity.rolloutPhase || (activeCity.isLaunchCity ? 'Phase 1 • Live Cluster' : 'Phase 2 • Upcoming Drop')}
                  </span>
                </div>
                <h3 className="font-serif text-3xl text-ink font-normal">
                  {activeCity.name}: {activeCity.speciality}
                </h3>
                <p className="text-sm text-muted leading-relaxed max-w-2xl">
                  {activeCity.narrative}
                </p>
                <div className="flex items-center gap-6 pt-2 text-xs font-mono">
                  <div>
                    <span className="text-muted block">Artisan Cluster:</span>
                    <strong className="text-ink">{activeCity.stats.weaversOrArtisans}</strong>
                  </div>
                  <div>
                    <span className="text-muted block">Annual Production:</span>
                    <strong className="text-ink">{activeCity.stats.annualProduction}</strong>
                  </div>
                  <div>
                    <span className="text-muted block">Verification:</span>
                    <strong className="text-emerald-700">Guild Stamped</strong>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col justify-between items-start lg:items-end gap-4 border-t lg:border-t-0 lg:border-l border-hairline pt-4 lg:pt-0 lg:pl-8">
                <div className="relative aspect-[16/10] w-full rounded overflow-hidden border border-hairline bg-surface">
                  <img src={activeCity.heroImage} alt={activeCity.name} className="w-full h-full object-cover" />
                </div>
                <Link to={`/city/${activeCity.id}`} className="w-full">
                  <Button variant="outline" size="sm" className="w-full">
                    <span>{activeCity.isLaunchCity ? 'Shop All 26 Panipat Products' : `View ${activeCity.name} Roadmap`}</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* City Products Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
            {cityFilteredProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      <WarpDivider withCenterGlyph />

            {/* =========================================================================
          SECTION 5.5: WHOLESALE & BULK ORDERS B2B SHOWCASE
          Hotels, Resorts, Corporate Gifting & Wedding Favors
         ========================================================================= */}
      <section className="py-16 bg-surface border-y border-hairline">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-gradient-to-br from-[#1C1B19] via-[#24221D] to-[#1C1B19] text-[#F7F3EA] p-8 sm:p-12 border border-white/10 shadow-float relative overflow-hidden">
            {/* Background thread motif */}
            <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-10 pointer-events-none bg-[radial-gradient(#D99A1E_1px,transparent_1px)] [background-size:16px_16px]" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-highlight/20 text-highlight text-xs font-mono uppercase tracking-wider border border-highlight/30">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Institutional Procurement • Panipat &amp; Beyond</span>
                </div>

                <h2 className="font-serif text-3xl sm:text-4xl text-white font-normal leading-tight">
                  We Also Supply Wholesale &amp; Bulk Orders Direct from the Looms
                </h2>

                <p className="text-sm text-white/70 max-w-2xl leading-relaxed">
                  Furnishing a boutique hotel, curating corporate Diwali hampers, or planning wedding trousseau? Source direct from Panipat master weavers and Moradabad brass forges with low MOQs, volume savings up to 38%, and a 7% platform fee.
                </p>

                {/* 3 Value Pillars */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/10">
                    <Package className="w-5 h-5 text-highlight shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-white">Low MOQs from 15 pcs</div>
                      <div className="text-[11px] text-white/60">No massive container mandates</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/10">
                    <Coins className="w-5 h-5 text-emerald-400 shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-white">Direct Mill Rates</div>
                      <div className="text-[11px] text-white/60">Save up to 38% vs distributors</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/10">
                    <Truck className="w-5 h-5 text-accent-light shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-white">Free Swatch Courier</div>
                      <div className="text-[11px] text-white/60">Dispatched in 24 hrs for testing</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="lg:col-span-4 flex flex-col gap-3 justify-center items-stretch lg:border-l lg:border-white/10 lg:pl-8">
                <Link to="/wholesale">
                  <Button variant="primary" size="lg" className="w-full bg-highlight hover:bg-highlight/90 text-ink font-semibold">
                    <span>Explore Wholesale B2B</span>
                    <ArrowRight className="w-4 h-4 ml-1.5" />
                  </Button>
                </Link>

                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => setIsQuoteModalOpen(true)}
                  className="w-full border-white/30 text-white hover:bg-white/10"
                >
                  <span>Request Instant RFQ / Swatch</span>
                </Button>

                <p className="text-[11px] text-center text-white/50">
                  GST invoices provided • Pan-India logistics partners
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <WarpDivider withCenterGlyph />

      {/* =========================================================================
          SECTION 6: ETSY-STYLE "WHAT IS ANANTRANG?" TRUST BANNER
          3 Pillars: Community, Direct Compensation, Audited Origin
         ========================================================================= */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-2">
          <span className="text-xs font-semibold text-accent uppercase tracking-wider">
            Authentic Indian Craft Commerce
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-ink">
            What is Anantrang?
          </h2>
          <p className="text-sm text-muted">
            A one-of-a-kind direct marketplace connecting generational maker families to Indian homes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 rounded-xl border border-hairline bg-surface space-y-3 text-center sm:text-left">
            <div className="w-12 h-12 rounded-full bg-accent/10 text-accent flex items-center justify-center mx-auto sm:mx-0">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl text-ink font-medium">A Community of Independent Looms</h3>
            <p className="text-xs text-muted leading-relaxed">
              There is no warehouse middleman or generic private label. You buy directly from registered workshops in Panipat, Moradabad, Varanasi, and beyond.
            </p>
          </div>

          <div className="p-6 rounded-xl border border-hairline bg-surface space-y-3 text-center sm:text-left">
            <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto sm:mx-0">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl text-ink font-medium">Support Independent Makers (93%)</h3>
            <p className="text-xs text-muted leading-relaxed">
              We cap platform fees at strictly 7%. 93% of your payment is remitted directly to the weaver&apos;s registered bank account within 48 hours of dispatch.
            </p>
          </div>

          <div className="p-6 rounded-xl border border-hairline bg-surface space-y-3 text-center sm:text-left">
            <div className="w-12 h-12 rounded-full bg-amber-50 text-amber-800 flex items-center justify-center mx-auto sm:mx-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl text-ink font-medium">Audited City Origin Seals</h3>
            <p className="text-xs text-muted leading-relaxed">
              Every item bears an indelible physical badge certifying geographical cluster origin. Enjoy cluster SpeedPost dispatch and a 7-day money-back guarantee.
            </p>
          </div>
        </div>
      </section>
      <BulkQuoteModal isOpen={isQuoteModalOpen} onClose={() => setIsQuoteModalOpen(false)} defaultCity="Panipat" />
    </div>
  );
};
