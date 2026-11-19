import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '@/data/categories';
import { ChevronLeft, ChevronRight, MapPin } from 'lucide-react';

const CATEGORY_THUMBNAILS: Record<string, string> = {
  bedsheets: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=260&q=80',
  towels: 'https://images.unsplash.com/photo-1616627547584-bf28cee262db?auto=format&fit=crop&w=260&q=80',
  curtains: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=260&q=80',
  sofa_covers: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=260&q=80',
  blankets: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=260&q=80',
  brassware: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=260&q=80',
  glassware: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=260&q=80',
  sarees: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=260&q=80',
  woollens: 'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?auto=format&fit=crop&w=260&q=80',
  leather: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=260&q=80',
  wooden_decor: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?auto=format&fit=crop&w=260&q=80',
  jewellery: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=260&q=80',
};

export const CategoryOriginBar: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -350 : 350;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="bg-surface border-b border-hairline py-6 shadow-sm relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Category Header */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold uppercase font-mono border border-emerald-300">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
                <span>Phase 1 Active • Panipat Hub</span>
              </span>
              <span className="text-muted text-xs">•</span>
              <span className="text-muted text-xs font-mono">26 Direct-from-Loom Products</span>
            </div>
            <h2 className="font-serif text-lg sm:text-xl text-ink font-medium">
              Explore Direct-from-Source Categories by Hub
            </h2>
            <p className="text-xs text-muted mt-0.5">
              Panipat bed &amp; bath textiles live now • Regional craft clusters expanding next
            </p>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scroll('left')}
              className="w-8 h-8 rounded-full border border-hairline bg-background hover:bg-surface text-ink flex items-center justify-center transition-all hover:scale-105 active:scale-95 shadow-sm"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scroll('right')}
              className="w-8 h-8 rounded-full border border-hairline bg-background hover:bg-surface text-ink flex items-center justify-center transition-all hover:scale-105 active:scale-95 shadow-sm"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Etsy-Style Circular Category Bubbles */}
        <div
          ref={scrollContainerRef}
          className="flex items-start gap-5 sm:gap-6 overflow-x-auto pb-2 scrollbar-none scroll-smooth select-none"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {CATEGORIES.map((cat) => {
            const isPanipat = cat.specialityCity.toLowerCase() === 'panipat';
            const imageUrl =
              CATEGORY_THUMBNAILS[cat.id] ||
              'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=260&q=80';

            return (
              <Link
                key={cat.id}
                to={`/catalog?category=${cat.id}&city=${cat.specialityCity.toLowerCase()}`}
                className="group flex flex-col items-center text-center shrink-0 w-24 sm:w-28 transition-transform hover:-translate-y-1"
              >
                {/* Circular Avatar with Ring Effect */}
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full p-1 bg-surface border border-hairline group-hover:border-accent group-hover:shadow-md transition-all">
                  <div className="w-full h-full rounded-full overflow-hidden bg-background relative">
                    <img
                      src={imageUrl}
                      alt={cat.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      loading="lazy"
                    />
                    {isPanipat && (
                      <div className="absolute inset-0 ring-2 ring-accent/30 rounded-full pointer-events-none" />
                    )}
                  </div>
                </div>

                {/* Category Label */}
                <span className="font-serif text-xs font-semibold text-ink group-hover:text-accent transition-colors line-clamp-1 mt-2">
                  {cat.name.split('&')[0]}
                </span>

                {/* Prominent City Origin Pill */}
                <span
                  className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[10px] font-medium tracking-tight mt-1 transition-colors ${
                    isPanipat
                      ? 'bg-emerald-100 text-emerald-900 border border-emerald-300 font-bold'
                      : 'bg-background text-muted border border-hairline group-hover:border-accent/30 group-hover:text-ink'
                  }`}
                >
                  <MapPin className={`w-2.5 h-2.5 shrink-0 ${isPanipat ? 'text-emerald-700' : 'text-accent/60'}`} />
                  <span>{cat.specialityCity} {isPanipat ? '• Live' : '• Next'}</span>
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
