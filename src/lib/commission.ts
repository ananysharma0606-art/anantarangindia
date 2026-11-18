export interface CommissionBreakdown {
  grossAmount: number;
  commissionRate: number; // e.g. 0.07 for 7%
  commissionAmount: number; // Platform fee
  makerPayout: number; // What the artisan receives directly via NEFT
  shippingFee: number;
  discount: number;
  buyerTotal: number;
}

/**
 * Calculates transparent 7% commission breakdown
 * @param itemsSubtotal - Total product prices before discounts
 * @param discount - Any voucher or promotional discount
 * @param commissionRate - Platform rate (defaults to 7% / 0.07)
 */
export function calculateCommissionBreakdown(
  itemsSubtotal: number,
  discount: number = 0,
  commissionRate: number = 0.07
): CommissionBreakdown {
  const effectiveProductTotal = Math.max(0, itemsSubtotal - discount);
  
  // Platform commission: 7% on the product value
  const commissionAmount = Math.round((effectiveProductTotal * commissionRate) * 100) / 100;
  
  // Direct Maker payout: remaining 93%
  const makerPayout = Math.round((effectiveProductTotal - commissionAmount) * 100) / 100;
  
  // Shipping rule: Free for orders >= ₹999, otherwise flat ₹79
  const shippingFee = effectiveProductTotal >= 999 || effectiveProductTotal === 0 ? 0 : 79;
  
  const buyerTotal = effectiveProductTotal + shippingFee;

  return {
    grossAmount: itemsSubtotal,
    commissionRate,
    commissionAmount,
    makerPayout,
    shippingFee,
    discount,
    buyerTotal,
  };
}
