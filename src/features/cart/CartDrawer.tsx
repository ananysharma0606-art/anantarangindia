import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCartStore } from '@/hooks/useCartStore';
import { Drawer } from '@/components/ui/Drawer';
import { Button } from '@/components/ui/Button';
import { CartItemRow } from './CartItemRow';
import { formatRupee } from '@/lib/utils';
import { ShieldCheck, ArrowRight, Tag } from 'lucide-react';

export const CartDrawer: React.FC = () => {
  const navigate = useNavigate();
  const {
    items,
    appliedCoupon,
    isCartDrawerOpen,
    setCartDrawerOpen,
    updateQuantity,
    removeItem,
    applyCoupon,
    removeCoupon,
    getFinancialBreakdown,
  } = useCartStore();

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState<string | null>(null);

  const breakdown = getFinancialBreakdown();

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError(null);
    const success = applyCoupon(couponInput);
    if (!success) {
      setCouponError('Invalid code. Try WEAVER10 (10% off) or PANIPAT (₹150 off)');
    } else {
      setCouponInput('');
    }
  };

  const handleCheckoutClick = () => {
    setCartDrawerOpen(false);
    navigate('/checkout');
  };

  return (
    <Drawer
      isOpen={isCartDrawerOpen}
      onClose={() => setCartDrawerOpen(false)}
      title="Direct Workshop Cart"
      subtitle={`${items.reduce((acc, i) => acc + i.quantity, 0)} items sourced directly from makers`}
      maxWidth="md"
      footer={
        items.length > 0 ? (
          <div className="space-y-3 text-left">
            {/* Free Shipping Meter */}
            <div className="bg-[#FAF7F0] border border-hairline rounded-[3px] p-2.5 text-xs text-ink space-y-1">
              <div className="flex justify-between font-medium">
                <span>
                  {breakdown.shippingFee === 0
                    ? '✓ Qualified for Free Direct Express Delivery'
                    : `Add ${formatRupee(999 - breakdown.grossAmount)} more for Free Shipping`}
                </span>
                <span className="font-mono text-muted text-[11px]">
                  {breakdown.shippingFee === 0 ? 'FREE' : '₹79'}
                </span>
              </div>
              <div className="w-full bg-hairline h-1 rounded-full overflow-hidden">
                <div
                  className="bg-accent h-full transition-all duration-300"
                  style={{
                    width: `${Math.min(100, (breakdown.grossAmount / 999) * 100)}%`,
                  }}
                />
              </div>
            </div>

            {/* Price Lines */}
            <div className="space-y-1.5 text-xs text-muted pt-1">
              <div className="flex justify-between">
                <span>Items Subtotal:</span>
                <span className="font-mono text-ink">{formatRupee(breakdown.grossAmount)}</span>
              </div>
              {breakdown.discount > 0 && (
                <div className="flex justify-between text-emerald-800 font-medium">
                  <span>Weaver Promotional Discount:</span>
                  <span className="font-mono">-{formatRupee(breakdown.discount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Direct Cluster Delivery:</span>
                <span className="font-mono text-ink">
                  {breakdown.shippingFee === 0 ? 'FREE' : formatRupee(breakdown.shippingFee)}
                </span>
              </div>
              <div className="pt-2 border-t border-hairline flex justify-between items-baseline text-sm font-semibold text-ink">
                <span>Total Payable:</span>
                <span className="font-mono text-base">{formatRupee(breakdown.buyerTotal)}</span>
              </div>
            </div>

            <Button
              variant="primary"
              className="w-full"
              size="lg"
              rightIcon={<ArrowRight className="w-4 h-4" strokeWidth={1.5} />}
              onClick={handleCheckoutClick}
            >
              Proceed to Direct Checkout
            </Button>
          </div>
        ) : null
      }
    >
      {items.length === 0 ? (
        <div className="py-20 text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-background border border-hairline mx-auto flex items-center justify-center text-muted">
            <ShieldCheck className="w-6 h-6" strokeWidth={1.5} />
          </div>
          <div className="space-y-1">
            <h3 className="font-serif text-lg text-ink font-normal">Your cart is empty</h3>
            <p className="text-xs text-muted max-w-xs mx-auto">
              Browse 400 TC jacquard bedsheets from Panipat, hand-hammered brass from Moradabad, or
              Banarasi silk.
            </p>
          </div>
          <Button variant="secondary" size="sm" onClick={() => setCartDrawerOpen(false)}>
            Explore All Crafts
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Items */}
          <div className="divide-y divide-hairline">
            {items.map((item) => (
              <CartItemRow
                key={`${item.productId}-${item.variantId}-${item.color}`}
                item={item}
                onUpdateQuantity={(qty) => updateQuantity(item.productId, qty, item.variantId)}
                onRemove={() => removeItem(item.productId, item.variantId)}
              />
            ))}
          </div>

          {/* Coupon input */}
          <div className="pt-2">
            {!appliedCoupon ? (
              <form onSubmit={handleApplyCoupon} className="space-y-1.5 text-left">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <input
                      type="text"
                      placeholder="Coupon Code (WEAVER10 or PANIPAT)"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                      className="w-full bg-surface border border-hairline rounded-md pl-8 pr-3 py-1.5 text-xs text-ink placeholder:text-muted/60 focus:outline-none focus:border-accent uppercase font-mono"
                    />
                    <Tag className="w-3.5 h-3.5 text-muted absolute left-2.5 top-2" strokeWidth={1.5} />
                  </div>
                  <Button type="submit" variant="secondary" size="sm">
                    Apply
                  </Button>
                </div>
                {couponError && <p className="text-[11px] text-rose-600">{couponError}</p>}
              </form>
            ) : (
              <div className="flex items-center justify-between p-2 rounded bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 font-medium">
                <span className="flex items-center gap-1.5 font-mono">
                  <Tag className="w-3.5 h-3.5 text-emerald-700" strokeWidth={1.5} />
                  Coupon &quot;{appliedCoupon}&quot; Applied (-{formatRupee(breakdown.discount)})
                </span>
                <button
                  type="button"
                  onClick={removeCoupon}
                  className="text-xs text-muted hover:text-rose-700 underline font-normal"
                >
                  Remove
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </Drawer>
  );
};
