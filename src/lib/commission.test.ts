import { describe, it, expect } from 'vitest';
import { calculateCommissionBreakdown } from './commission';

describe('Commission and Fee Split Engine', () => {
  it('calculates 7% platform fee and 93% maker payout accurately for ₹1,050', () => {
    // 1050 * 0.07 = 73.50
    // 1050 - 73.50 = 976.50
    const result = calculateCommissionBreakdown(1050, 0, 0.07);
    
    expect(result.grossAmount).toBe(1050);
    expect(result.commissionAmount).toBe(73.5);
    expect(result.makerPayout).toBe(976.5);
    expect(result.shippingFee).toBe(0); // >= 999 is free shipping
    expect(result.buyerTotal).toBe(1050);
  });

  it('handles shipping threshold correctly (orders below ₹999 incur ₹79 fee)', () => {
    const result = calculateCommissionBreakdown(800, 0, 0.07);
    
    expect(result.grossAmount).toBe(800);
    expect(result.commissionAmount).toBe(56);
    expect(result.makerPayout).toBe(744);
    expect(result.shippingFee).toBe(79);
    expect(result.buyerTotal).toBe(879);
  });

  it('factors in promotional discounts before commission split', () => {
    const result = calculateCommissionBreakdown(1200, 200, 0.07);
    // Effective total: 1000
    // Commission: 70
    // Maker: 930
    expect(result.commissionAmount).toBe(70);
    expect(result.makerPayout).toBe(930);
    expect(result.buyerTotal).toBe(1000);
  });
});
