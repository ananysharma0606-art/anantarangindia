import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Product } from '@/types/domain';
import { formatRupee } from '@/lib/utils';
import { OriginSeal } from '@/components/ui/OriginSeal';
import { getMakerById } from '@/data/makers';
import { useWishlistStore } from '@/hooks/useWishlistStore';
import { useCartStore } from '@/hooks/useCartStore';
import { useToast } from '@/components/ui/Toast';
import { Heart, Plus, Check } from 'lucide-react';

export interface ProductCardProps {
  product: Product;
  className?: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, className }) => {
  const maker = getMakerById(product.makerId);
  const isInWishlist = useWishlistStore((s) => s.isInWishlist(product.id));
  const toggleWishlist = useWishlistStore((s) => s.toggleWishlist);
  const { addItem } = useCartStore();
  const { showToast } = useToast();

  const [isHovered, setIsHovered] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  // Extract key craft detail from specifications
  const craftTag =
    product.specifications?.['Thread Count'] ||
    product.specifications?.Material?.split(' ')[0] ||
    product.specifications?.Weave ||
    product.cityName;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product.id, product.variants?.[0]?.id, product.colors?.[0], 1);
    setJustAdded(true);
    showToast(`Added "${product.name}" to cart`, 'success');
    setTimeout(() => setJustAdded(false), 1500);
  };

  const hasSecondImage = product.images.length > 1;

  return (
    <article
      className={`group flex flex-col justify-between text-left transition-all ${className || ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Product Image Frame with Gallery Archival Border */}
      <div className="relative aspect-[4/5] bg-[#EFE9DC] overflow-hidden rounded-[4px] border border-hairline group-hover:border-accent/40 transition-colors shadow-sm">
        <Link to={`/product/${product.id}`} className="block w-full h-full relative">
          <img
            src={isHovered && hasSecondImage ? product.images[1] : product.images[0]}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover object-center transition-all duration-500 group-hover:scale-105"
          />

          {/* Micro Weave Indicator */}
          {hasSecondImage && (
            <div className="absolute top-2.5 left-2.5 opacity-0 group-hover:opacity-100 transition-opacity bg-dark/75 backdrop-blur-sm text-white text-[9px] font-mono px-1.5 py-0.5 rounded-[2px]">
              Inspecting Weave
            </div>
          )}
        </Link>

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className="absolute top-2.5 right-2.5 p-1.5 rounded-full bg-surface/90 hover:bg-surface text-ink/70 hover:text-ink shadow-sm transition-transform active:scale-95"
          aria-label={isInWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart
            className={`w-3.5 h-3.5 ${isInWishlist ? 'fill-rose-700 text-rose-700' : ''}`}
            strokeWidth={1.5}
          />
        </button>

        {/* Subtle Origin Stamp badge on bottom */}
        <div className="absolute bottom-2.5 left-2.5 pointer-events-none">
          <OriginSeal city={product.cityName} size="sm" isLaunchCity={product.cityId === 'panipat'} />
        </div>

        {/* Quick Add Pill on Hover */}
        <button
          type="button"
          onClick={handleQuickAdd}
          className="absolute bottom-2.5 right-2.5 opacity-0 group-hover:opacity-100 transition-all translate-y-1 group-hover:translate-y-0 px-2.5 py-1.5 rounded bg-surface/95 text-ink hover:bg-ink hover:text-white border border-hairline text-[11px] font-medium shadow-md flex items-center gap-1 active:scale-95"
        >
          {justAdded ? (
            <>
              <Check className="w-3 h-3 text-emerald-600" />
              <span>Added</span>
            </>
          ) : (
            <>
              <Plus className="w-3 h-3" />
              <span>Quick Bag</span>
            </>
          )}
        </button>
      </div>

      {/* Meta Area */}
      <div className="pt-3 pb-1 space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] uppercase tracking-wider text-muted font-sans font-medium truncate">
            {maker.brandName}
          </p>
          {craftTag && (
            <span className="text-[9px] font-mono text-accent bg-accent/5 px-1.5 py-0.5 rounded border border-accent/15 shrink-0">
              {craftTag}
            </span>
          )}
        </div>

        <Link
          to={`/product/${product.id}`}
          className="block font-serif text-sm sm:text-base text-ink font-normal leading-snug line-clamp-1 hover:text-accent transition-colors"
        >
          {product.name}
        </Link>

        <div className="flex items-baseline justify-between pt-0.5">
          <div className="flex items-baseline gap-2">
            <span className="font-sans font-semibold text-sm text-ink">
              {formatRupee(product.price)}
            </span>
            {product.mrp > product.price && (
              <span className="font-sans text-xs text-muted/60 line-through">
                {formatRupee(product.mrp)}
              </span>
            )}
          </div>
          {product.mrp > product.price ? (
            <span className="text-[10px] text-emerald-800 font-medium bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
              Save {Math.round(((product.mrp - product.price) / product.mrp) * 100)}%
            </span>
          ) : (
            <span className="text-[10px] text-muted font-mono">
              Loom Direct
            </span>
          )}
        </div>
      </div>
    </article>
  );
};
