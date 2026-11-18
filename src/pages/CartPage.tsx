import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCartStore } from '@/hooks/useCartStore';
import { PRODUCTS } from '@/data/products';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { OriginSeal } from '@/components/ui/OriginSeal';
import { formatRupee } from '@/lib/utils';
import { SeoHead } from '@/components/common/SeoHead';
import {
  ShoppingBag,
  Trash2,
  ArrowRight,
  ShieldCheck,
  Tag,
  Truck,
} from 'lucide-react';
import { useToast } from '@/components/ui/Toast';

export const CartPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    items,
    updateQuantity,
    removeItem,
    clearCart,
    getFinancialBreakdown,
    applyCoupon,
    removeCoupon,
    appliedCoupon,
  } = useCartStore();
  const { showToast } = useToast();

  const [inputCoupon, setInputCoupon] = useState('');
  const breakdown = getFinancialBreakdown();

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputCoupon.trim()) return;
    const ok = applyCoupon(inputCoupon.trim());
    if (ok) {
      showToast(`Coupon "${inputCoupon.toUpperCase()}" applied!`, 'success');
      setInputCoupon('');
    } else {
      showToast('Invalid coupon. Try WEAVER10 or PANIPAT', 'error');
    }
  };

  if (items.length === 0) {
    return (
      <div className="bg-background min-h-[70vh] flex items-center justify-center text-ink py-16 px-4">
        <SeoHead title="Shopping Bag | Anantrang" />
        <div className="text-center max-w-md space-y-4">
          <div className="w-16 h-16 rounded-full bg-surface border border-hairline flex items-center justify-center mx-auto text-muted">
            <ShoppingBag className="w-8 h-8" />
          </div>
          <h1 className="font-serif text-3xl font-normal text-ink">Your craft bag is empty</h1>
          <p className="text-xs text-muted leading-relaxed">
            Support certified Indian artisan clusters directly. Explore authentic handloom bedding, brassware, and weaves from our launch city of Panipat.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row justify-center gap-3">
            <Link to="/city/panipat">
              <Button variant="primary">
                Explore Panipat Weaves
              </Button>
            </Link>
            <Link to="/catalog">
              <Button variant="outline">
                Browse All 8 Cities
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const freeDeliveryThreshold = 999;
  const remainingForFree = Math.max(0, freeDeliveryThreshold - breakdown.grossAmount);

  return (
    <div className="bg-background min-h-screen text-ink py-10 lg:py-16">
      <SeoHead title="Your Craft Bag | Anantrang" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between pb-4 border-b border-hairline">
          <div>
            <h1 className="font-serif text-3xl sm:text-4xl text-ink font-normal">
              Your Craft Bag ({items.reduce((acc, i) => acc + i.quantity, 0)} items)
            </h1>
            <p className="text-xs text-muted mt-1">
              Direct artisan orders with certified city origin seals
            </p>
          </div>
          <button
            type="button"
            onClick={clearCart}
            className="text-xs text-muted hover:text-rose-700 transition-colors flex items-center gap-1"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear Bag</span>
          </button>
        </div>

        {/* Free Shipping Progress */}
        {remainingForFree > 0 ? (
          <div className="mb-8 p-3.5 rounded-lg bg-surface border border-hairline text-xs flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Truck className="w-4 h-4 text-accent" />
              <span>
                Add <strong className="text-ink">{formatRupee(remainingForFree)}</strong> more of artisan crafts for <strong>Free Cluster Delivery</strong>
              </span>
            </div>
            <div className="w-36 h-2 bg-hairline rounded-full overflow-hidden hidden sm:block">
              <div
                className="bg-accent h-full transition-all duration-300"
                style={{ width: `${Math.min(100, (breakdown.grossAmount / freeDeliveryThreshold) * 100)}%` }}
              />
            </div>
          </div>
        ) : (
          <div className="mb-8 p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-center gap-2">
            <Truck className="w-4 h-4 text-emerald-600" />
            <span>Your bag qualifies for <strong>Free Direct Artisan Delivery</strong> anywhere in India!</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Items List */}
          <div className="lg:col-span-8 space-y-4">
            <div className="border border-hairline rounded-lg bg-surface divide-y divide-hairline">
              {items.map((item) => {
                const product = PRODUCTS.find((p) => p.id === item.productId);
                if (!product) return null;
                const variant = product.variants.find((v) => v.id === item.variantId);
                const price = variant ? variant.price : product.price;

                return (
                  <div key={`${item.productId}-${item.variantId}-${item.color}`} className="p-5 flex flex-col sm:flex-row gap-5 items-start">
                    <Link
                      to={`/product/${product.id}`}
                      className="w-24 h-28 sm:w-28 sm:h-32 rounded overflow-hidden border border-hairline bg-background shrink-0 block group"
                    >
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </Link>

                    <div className="flex-1 space-y-2 text-left">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <OriginSeal city={product.cityName} size="sm" />
                            <span className="text-[11px] font-semibold text-accent uppercase tracking-wider">
                              {product.cityName} Artisan Cluster
                            </span>
                          </div>
                          <Link
                            to={`/product/${product.id}`}
                            className="font-serif text-base sm:text-lg font-medium text-ink hover:text-accent transition-colors line-clamp-1"
                          >
                            {product.name}
                          </Link>
                        </div>

                        <div className="text-right">
                          <div className="font-serif text-base sm:text-lg font-semibold text-ink">
                            {formatRupee(price * item.quantity)}
                          </div>
                          {item.quantity > 1 && (
                            <div className="text-[11px] text-muted">
                              {formatRupee(price)} each
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Variant & Color details */}
                      {(variant || item.color) && (
                        <div className="text-xs text-muted space-x-2">
                          {variant && <span>Option: <strong className="text-ink">{variant.label}</strong></span>}
                          {item.color && <span>Color: <strong className="text-ink">{item.color}</strong></span>}
                        </div>
                      )}

                      {/* Controls */}
                      <div className="pt-2 flex items-center justify-between text-xs">
                        <div className="inline-flex items-center border border-hairline rounded bg-background">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.productId, item.quantity - 1, item.variantId)}
                            className="px-2.5 py-1 text-ink hover:bg-surface text-sm"
                          >
                            -
                          </button>
                          <span className="px-3 py-1 font-mono font-medium text-ink min-w-[28px] text-center">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.productId, item.quantity + 1, item.variantId)}
                            className="px-2.5 py-1 text-ink hover:bg-surface text-sm"
                          >
                            +
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeItem(item.productId, item.variantId)}
                          className="text-muted hover:text-rose-700 transition-colors flex items-center gap-1 text-xs"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-2 text-xs">
              <Link to="/catalog" className="text-accent hover:underline flex items-center gap-1 font-medium">
                <span>← Continue Discovering Indian Crafts</span>
              </Link>
            </div>
          </div>

          {/* Right Summary Column */}
          <div className="lg:col-span-4 space-y-6">
            {/* Price Summary Card */}
            <div className="p-6 rounded-lg border border-hairline bg-surface space-y-5 shadow-sm">
              <h2 className="font-serif text-xl text-ink font-normal border-b border-hairline pb-3">
                Order Summary
              </h2>

              {/* Coupon Form */}
              <div>
                {appliedCoupon ? (
                  <div className="p-2.5 bg-emerald-50 border border-emerald-200 rounded flex items-center justify-between text-xs text-emerald-800">
                    <div className="flex items-center gap-1.5 font-mono font-semibold">
                      <Tag className="w-3.5 h-3.5" />
                      <span>{appliedCoupon}</span>
                    </div>
                    <button
                      type="button"
                      onClick={removeCoupon}
                      className="text-xs text-rose-700 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <Input
                      placeholder="Promo code (e.g. WEAVER10)"
                      value={inputCoupon}
                      onChange={(e) => setInputCoupon(e.target.value)}
                      className="text-xs uppercase"
                    />
                    <Button variant="outline" size="sm" type="submit">
                      Apply
                    </Button>
                  </form>
                )}
                <div className="flex gap-2 mt-1.5 text-[10px] text-muted">
                  <span>Try: <button type="button" onClick={() => applyCoupon('WEAVER10')} className="underline text-accent">WEAVER10</button> (10% off)</span>
                  <span>•</span>
                  <span><button type="button" onClick={() => applyCoupon('PANIPAT')} className="underline text-accent">PANIPAT</button> (₹150 off)</span>
                </div>
              </div>

              {/* Calculation Rows */}
              <div className="space-y-2.5 text-xs border-t border-hairline pt-4">
                <div className="flex justify-between text-ink">
                  <span className="text-muted">Item Subtotal</span>
                  <span className="font-medium">{formatRupee(breakdown.grossAmount)}</span>
                </div>

                {breakdown.discount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Discount ({appliedCoupon})</span>
                    <span className="font-medium">-{formatRupee(breakdown.discount)}</span>
                  </div>
                )}

                <div className="flex justify-between text-ink">
                  <span className="text-muted">Cluster Delivery</span>
                  <span>
                    {breakdown.shippingFee === 0 ? (
                      <span className="text-emerald-700 font-semibold uppercase">Free</span>
                    ) : (
                      formatRupee(breakdown.shippingFee)
                    )}
                  </span>
                </div>

                <div className="border-t border-hairline pt-3 flex justify-between text-base font-semibold text-ink">
                  <span>Total Amount</span>
                  <span className="font-serif text-xl">{formatRupee(breakdown.buyerTotal)}</span>
                </div>
                <p className="text-[11px] text-muted">Includes GST and packaging at origin workshop.</p>
              </div>

              {/* 7% Commission Visual Explainer */}
              <div className="p-3.5 bg-background rounded border border-hairline space-y-2 text-xs">
                <div className="flex items-center justify-between font-medium text-ink text-[11px] uppercase tracking-wider">
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Fair Split Ledger</span>
                  </span>
                  <span className="text-emerald-700">93% to Artisan</span>
                </div>
                <div className="h-1.5 w-full bg-hairline rounded-full overflow-hidden flex">
                  <div className="bg-emerald-600 h-full" style={{ width: '93%' }} />
                  <div className="bg-accent h-full" style={{ width: '7%' }} />
                </div>
                <div className="flex justify-between text-[11px] text-muted pt-1">
                  <span>Artisan Payout: <strong className="text-emerald-700">{formatRupee(breakdown.makerPayout)}</strong></span>
                  <span>Anantrang Fee: <span className="text-accent">{formatRupee(breakdown.commissionAmount)} (7%)</span></span>
                </div>
              </div>

              {/* Proceed to Checkout CTA */}
              <Button
                variant="primary"
                size="lg"
                onClick={() => navigate('/checkout')}
                className="w-full flex items-center justify-center gap-2 shadow-sm"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
