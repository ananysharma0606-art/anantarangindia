import React from 'react';
import { Link } from 'react-router-dom';
import { CartItem } from '@/types/domain';
import { PRODUCTS } from '@/data/products';
import { getMakerById } from '@/data/makers';
import { formatRupee } from '@/lib/utils';
import { OriginSeal } from '@/components/ui/OriginSeal';
import { Trash2 } from 'lucide-react';

export interface CartItemRowProps {
  item: CartItem;
  onUpdateQuantity: (quantity: number) => void;
  onRemove: () => void;
}

export const CartItemRow: React.FC<CartItemRowProps> = ({ item, onUpdateQuantity, onRemove }) => {
  const product = PRODUCTS.find((p) => p.id === item.productId);
  if (!product) return null;

  const variant = product.variants.find((v) => v.id === item.variantId);
  const maker = getMakerById(product.makerId);
  const basePrice = variant ? variant.price : product.price;

  const isWholesale = item.orderType === 'wholesale' || item.quantity >= 15;
  let effectiveUnitPrice = item.customUnitPrice;
  if (!effectiveUnitPrice) {
    if (isWholesale) {
      let discountRate = 0.2;
      if (item.quantity >= 200) discountRate = 0.38;
      else if (item.quantity >= 50) discountRate = 0.3;
      effectiveUnitPrice = Math.round(basePrice * (1 - discountRate));
    } else {
      effectiveUnitPrice = basePrice;
    }
  }

  return (
    <div className="flex gap-4 py-4 border-b border-hairline last:border-0 text-left">
      {/* Thumbnail */}
      <Link
        to={`/product/${product.slug}`}
        className="w-20 h-24 rounded-[3px] overflow-hidden bg-[#EFE9DC] border border-hairline shrink-0"
      >
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover object-center"
        />
      </Link>

      {/* Details */}
      <div className="flex-1 flex flex-col justify-between text-xs">
        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-mono tracking-wider text-muted truncate max-w-[140px]">
              {maker.brandName}
            </span>
            <OriginSeal city={product.cityName} size="sm" showIcon={false} />
          </div>

          <Link
            to={`/product/${product.slug}`}
            className="font-serif text-sm text-ink font-normal hover:text-accent transition-colors line-clamp-1"
          >
            {product.name}
          </Link>

          {(variant || item.color) && (
            <div className="text-[11px] text-muted space-x-2">
              {variant && <span>{variant.label}</span>}
              {variant && item.color && <span>•</span>}
              {item.color && <span>{item.color}</span>}
            </div>
          )}

          {/* Order type indicator */}
          <div className="pt-0.5">
            {isWholesale ? (
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-100 text-amber-900 border border-amber-300">
                <span>Wholesale B2B</span>
                <span>•</span>
                <span>{formatRupee(effectiveUnitPrice)}/pc</span>
              </span>
            ) : (
              <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-mono text-muted bg-[#F1EFEA] border border-hairline">
                Regular Home Order
              </span>
            )}
          </div>
        </div>

        {/* Pricing & Stepper */}
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center border border-hairline rounded-[3px] bg-surface font-mono text-xs">
            <button
              type="button"
              onClick={() => onUpdateQuantity(item.quantity - 1)}
              className="px-2 py-0.5 text-muted hover:text-ink hover:bg-background transition-colors"
              aria-label="Decrease quantity"
            >
              -
            </button>
            <span className="px-2 py-0.5 font-medium text-ink min-w-[24px] text-center">
              {item.quantity}
            </span>
            <button
              type="button"
              onClick={() => onUpdateQuantity(item.quantity + 1)}
              className="px-2 py-0.5 text-muted hover:text-ink hover:bg-background transition-colors"
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-sans font-semibold text-sm text-ink">
              {formatRupee(effectiveUnitPrice * item.quantity)}
            </span>
            <button
              type="button"
              onClick={onRemove}
              className="text-muted/60 hover:text-rose-700 transition-colors p-1"
              aria-label="Remove item"
            >
              <Trash2 className="w-3.5 h-3.5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
