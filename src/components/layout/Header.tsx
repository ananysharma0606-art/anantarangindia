import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCartStore } from '@/hooks/useCartStore';
import { useWishlistStore } from '@/hooks/useWishlistStore';
import { useAuthStore } from '@/hooks/useAuthStore';
import { OriginSeal } from '@/components/ui/OriginSeal';
import { ShoppingBag, Heart, Search, User, X, ChevronDown, Menu } from 'lucide-react';
import { CITIES } from '@/data/cities';

export const Header: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [cityDropdownOpen, setCityDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const totalCartItems = useCartStore((s) => s.getTotalItemsCount());
  const setCartDrawerOpen = useCartStore((s) => s.setCartDrawerOpen);
  const wishlistCount = useWishlistStore((s) => s.productIds.length);
  const { currentUser, setAuthModalOpen } = useAuthStore();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/catalog?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <>
      {/* Top running announcement bar */}
      <div className="bg-[#1C1B19] text-[#F7F3EA] text-xs py-1.5 px-4 text-center tracking-wide font-sans border-b border-white/10 flex items-center justify-center gap-2 flex-wrap">
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold tracking-wider uppercase font-mono">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>Phase 1 Active • Panipat Hub</span>
        </span>
        <span className="text-muted/60">•</span>
        <span className="text-white/90">
          Loom-direct home textiles from India&apos;s weaving capital. Zero showroom markups.
        </span>
        <span className="text-muted/60 hidden md:inline">•</span>
        <span className="text-emerald-400 font-medium hidden md:inline">Free Delivery ₹999+</span>
        <span className="text-muted/60 hidden sm:inline">•</span>
        <Link
          to="/wholesale"
          className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-400/20 text-amber-300 hover:bg-amber-400/30 text-[11px] font-semibold transition-colors"
        >
          <span>Hospitality &amp; Bulk Procurement</span>
          <span className="text-[10px]">→</span>
        </Link>
      </div>

      <header className="sticky top-0 z-40 bg-surface/98 backdrop-blur-md border-b border-hairline transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Main Header Row: Logo - Wide Search Bar - Account/Cart Actions */}
          <div className="flex items-center justify-between h-20 gap-4 lg:gap-8">
            {/* Left: Brand Identity */}
            <div className="flex items-center gap-3 shrink-0">
              <Link to="/" className="flex items-center gap-2.5 group">
                <div className="w-10 h-10 rounded-[6px] bg-ink flex items-center justify-center text-background font-serif text-2xl font-normal transition-transform group-hover:scale-105 shadow-sm">
                  अ
                </div>
                <div className="flex flex-col text-left">
                  <div className="flex items-center gap-1.5">
                    <span className="font-serif text-2xl text-ink font-normal tracking-tight">
                      Anantrang
                    </span>
                    <span className="hidden sm:inline-block">
                      <OriginSeal city="Panipat" isLaunchCity size="sm" />
                    </span>
                  </div>
                  <span className="text-[10px] font-sans text-muted tracking-tight hidden xl:block">
                    Loom-direct home living • Starting with Panipat
                  </span>
                </div>
              </Link>
            </div>

            {/* Center: Etsy-Style Wide Search Bar */}
            <div className="flex-1 max-w-2xl hidden md:block">
              <form onSubmit={handleSearchSubmit} className="relative flex items-center w-full">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for handloom bedsheets, Moradabad brass, Banarasi silk, jewellery..."
                  className="w-full pl-5 pr-12 py-2.5 text-xs bg-background border-2 border-hairline hover:border-muted/50 focus:border-accent rounded-full text-ink focus:outline-none transition-all shadow-inner"
                />
                <button
                  type="submit"
                  aria-label="Search"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-accent hover:bg-accent/90 text-white flex items-center justify-center transition-transform active:scale-95 shadow-sm"
                >
                  <Search className="w-4 h-4" strokeWidth={2} />
                </button>
              </form>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              {/* Mobile Search Icon */}
              <button
                type="button"
                onClick={() => navigate('/catalog')}
                className="md:hidden p-2 text-muted hover:text-ink rounded transition-colors"
                aria-label="Search"
              >
                <Search className="w-5 h-5" strokeWidth={1.5} />
              </button>

              {/* Wishlist Link */}
              <Link
                to="/catalog?wishlist=true"
                className="relative p-2 text-muted hover:text-ink hover:bg-hairline/40 rounded-full transition-colors"
                aria-label="View wishlist"
              >
                <Heart className="w-5 h-5" strokeWidth={1.5} />
                {wishlistCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-rose-600 text-white text-[9px] font-bold flex items-center justify-center shadow-sm">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              {/* Persona / Account Toggle (Etsy style Sign In / Profile) */}
              <button
                type="button"
                onClick={() => setAuthModalOpen(true)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-hairline hover:border-accent/40 bg-background text-xs font-medium text-ink transition-colors"
              >
                <User className="w-4 h-4 text-accent" strokeWidth={1.5} />
                <span className="hidden sm:inline text-xs font-medium truncate max-w-[110px]">
                  {currentUser.role === 'maker' ? 'Shiva Handloom' : currentUser.name.split(' ')[0]}
                </span>
              </button>

              {/* Cart Drawer Trigger */}
              <button
                type="button"
                onClick={() => setCartDrawerOpen(true)}
                className="relative flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-accent bg-accent text-white hover:bg-accent/90 transition-all text-xs font-medium shadow-sm active:scale-95"
                aria-label="Open cart drawer"
              >
                <ShoppingBag className="w-4 h-4 text-white" strokeWidth={1.5} />
                <span className="font-mono font-semibold">{totalCartItems}</span>
              </button>

              {/* Mobile Menu Button */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 text-muted hover:text-ink rounded"
                aria-label="Open menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Sub-Header Category Navigation (Etsy-Style Clean Row) */}
          <nav className="hidden md:flex items-center justify-between py-2 border-t border-hairline/80 text-xs overflow-x-auto scrollbar-none">
            <div className="flex items-center gap-6 overflow-x-auto whitespace-nowrap scrollbar-none py-1">
              <Link
                to="/city/panipat"
                className="font-semibold text-amber-900 hover:text-accent transition-colors flex items-center gap-1"
              >
                <span className="w-2 h-2 rounded-full bg-accent" />
                <span>Panipat Launch Hub</span>
              </Link>

              {/* Dropdown for All 8 Cities */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setCityDropdownOpen(!cityDropdownOpen)}
                  className="flex items-center gap-1 font-medium text-ink hover:text-accent transition-colors focus:outline-none"
                >
                  <span>Cities of Origin</span>
                  <ChevronDown className="w-3 h-3 text-muted" />
                </button>

                {cityDropdownOpen && (
                  <div
                    className="absolute top-7 left-0 w-64 bg-surface border border-hairline rounded-lg shadow-float py-2 z-50 text-left"
                    onMouseLeave={() => setCityDropdownOpen(false)}
                  >
                    <div className="px-3.5 py-1.5 text-[10px] uppercase font-mono tracking-widest text-muted border-b border-hairline/60 flex justify-between">
                      <span>Cluster Roadmap</span>
                      <span className="text-[9px] text-emerald-700 font-bold">Panipat Live</span>
                    </div>
                    {CITIES.map((city) => (
                      <Link
                        key={city.id}
                        to={`/city/${city.id}`}
                        onClick={() => setCityDropdownOpen(false)}
                        className="px-3.5 py-2 flex items-center justify-between hover:bg-background transition-colors text-xs text-ink"
                      >
                        <div className="flex items-center gap-1.5 truncate max-w-[130px]">
                          <span className="font-medium">{city.name}</span>
                          {city.isLaunchCity && (
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" />
                          )}
                        </div>
                        <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                          city.isLaunchCity
                            ? 'bg-emerald-100 text-emerald-900 font-bold'
                            : 'bg-background text-muted border border-hairline'
                        }`}>
                          {city.isLaunchCity ? 'Phase 1 Live' : 'Phase 2/3'}
                        </span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Primary craft categories */}
              <Link to="/catalog?category=bedsheets" className="text-muted hover:text-ink transition-colors">
                Bedsheets
              </Link>
              <Link to="/catalog?category=brassware" className="text-muted hover:text-ink transition-colors">
                Moradabad Brass
              </Link>
              <Link to="/catalog?category=glassware" className="text-muted hover:text-ink transition-colors">
                Firozabad Glass
              </Link>
              <Link to="/catalog?category=sarees" className="text-muted hover:text-ink transition-colors">
                Varanasi Silks
              </Link>
              <Link to="/catalog?category=woollens" className="text-muted hover:text-ink transition-colors">
                Ludhiana Woollens
              </Link>
              <Link to="/catalog?category=leather" className="text-muted hover:text-ink transition-colors">
                Kanpur Leather
              </Link>
              <Link to="/catalog?category=wooden_decor" className="text-muted hover:text-ink transition-colors">
                Wood Carvings
              </Link>
              <Link to="/catalog?category=jewellery" className="text-muted hover:text-ink transition-colors">
                Jaipur Jewellery
              </Link>
            </div>

            <div className="flex items-center gap-3 shrink-0 pl-4 border-l border-hairline text-xs">
              <Link
                to="/wholesale"
                className="font-medium text-ink hover:text-accent flex items-center gap-1.5 px-2.5 py-1 rounded bg-amber-50 border border-amber-200/80 text-[11px] transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-amber-600" />
                <span className="font-semibold text-amber-950">Regular &amp; Wholesale</span>
              </Link>
              <Link
                to="/maker"
                className="font-semibold text-accent hover:underline flex items-center gap-1.5"
              >
                <span>Artisan Portal</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
              </Link>
            </div>
          </nav>

          {/* Mobile Drawer Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-hairline space-y-3 bg-surface">
              {/* Mobile Search Input */}
              <form onSubmit={handleSearchSubmit} className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Indian crafts & weavers..."
                  className="w-full pl-4 pr-10 py-2 text-xs bg-background border border-hairline rounded-full"
                />
                <button type="submit" className="absolute right-2.5 top-2.5 text-accent">
                  <Search className="w-4 h-4" />
                </button>
              </form>

              <div className="grid grid-cols-2 gap-2 text-xs font-medium pt-2">
                <Link
                  to="/city/panipat"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded bg-amber-50 text-amber-900 border border-amber-200"
                >
                  Panipat Launch Hub
                </Link>
                <Link
                  to="/wholesale"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded bg-amber-100/70 text-amber-950 border border-amber-300 font-semibold"
                >
                  Regular & Wholesale (B2C & B2B)
                </Link>
                <Link
                  to="/maker"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded bg-accent/5 text-accent border border-accent/20"
                >
                  Artisan Portal
                </Link>
                <Link
                  to="/catalog"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded bg-background border border-hairline"
                >
                  All 84 Crafts
                </Link>
                <Link
                  to="/style-guide"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded bg-background border border-hairline"
                >
                  Design System
                </Link>
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
};
