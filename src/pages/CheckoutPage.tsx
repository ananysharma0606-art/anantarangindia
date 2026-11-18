import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCartStore } from '@/hooks/useCartStore';
import { AddressStep, AddressFormData } from '@/features/checkout/AddressStep';
import { PaymentStep, PaymentMethod } from '@/features/checkout/PaymentStep';
import { OrderSuccess } from '@/features/checkout/OrderSuccess';
import { createOrder } from '@/api/orders';
import { Order, ShippingAddress } from '@/types/domain';
import { PRODUCTS } from '@/data/products';
import { formatRupee } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { OriginSeal } from '@/components/ui/OriginSeal';
import { SeoHead } from '@/components/common/SeoHead';
import { useToast } from '@/components/ui/Toast';
import { ShieldCheck, Lock, Loader2, Sparkles } from 'lucide-react';

export const CheckoutPage: React.FC = () => {
  const { items, getFinancialBreakdown, clearCart, addItem } = useCartStore();
  const { showToast } = useToast();

  const [step, setStep] = useState<'address' | 'payment' | 'processing' | 'success'>('address');
  const [shippingAddress, setShippingAddress] = useState<ShippingAddress | null>(null);
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const breakdown = getFinancialBreakdown();

  // If cart is empty, allow 1-click demo item addition for pitch presentation
  const handleLoadDemoItem = () => {
    addItem('pan-001', 'v-pan-001-king', 'Indigo Royal', 1);
    showToast('Loaded Panipat 400 TC Bedsheet for Demo Checkout', 'success');
  };

  const handleAddressSubmit = (data: AddressFormData) => {
    setShippingAddress(data);
    setStep('payment');
  };

  const handlePayment = async (method: PaymentMethod, _details: Record<string, string>) => {
    if (!shippingAddress) return;

    setIsProcessing(true);
    setStep('processing');

    try {
      // Build order items from stored cart items
      const orderItems = items
        .map((i) => {
          const prod = PRODUCTS.find((p) => p.id === i.productId);
          if (!prod) return null;
          const variant = prod.variants.find((v) => v.id === i.variantId);
          return {
            product: prod,
            variant,
            color: i.color,
            quantity: i.quantity,
            priceAtPurchase: variant ? variant.price : prod.price,
          };
        })
        .filter((i): i is NonNullable<typeof i> => i !== null);

      const orderId = `ANTR-${Date.now().toString().slice(-6)}`;
      const newOrder: Order = {
        id: orderId,
        createdAt: new Date().toISOString(),
        items: orderItems,
        shippingAddress,
        paymentMethod: method,
        grossAmount: breakdown.grossAmount,
        discount: breakdown.discount,
        shippingFee: breakdown.shippingFee,
        commissionAmount: breakdown.commissionAmount,
        makerPayout: breakdown.makerPayout,
        buyerTotal: breakdown.buyerTotal,
        status: 'Processing in Workshop',
        trackingNumber: `IN-POST-PP-${Date.now().toString().slice(-6)}`,
      };

      // Simulated network processing delay
      await new Promise((resolve) => setTimeout(resolve, 1800));
      await createOrder(newOrder);

      setCompletedOrder(newOrder);
      clearCart();
      setStep('success');
      showToast('Payment confirmed! Direct order placed with artisan.', 'success');
    } catch {
      showToast('Payment processing failed. Please try again.', 'error');
      setStep('payment');
    } finally {
      setIsProcessing(false);
    }
  };

  if (step === 'success' && completedOrder) {
    return (
      <div className="bg-background min-h-screen text-ink py-12 px-4 sm:px-6 lg:px-8">
        <SeoHead title={`Order ${completedOrder.id} Confirmed | Anantrang`} />
        <OrderSuccess order={completedOrder} />
      </div>
    );
  }

  if (items.length === 0 && step !== 'success') {
    return (
      <div className="bg-background min-h-[70vh] flex items-center justify-center text-ink py-16 px-4">
        <SeoHead title="Checkout | Anantrang" />
        <div className="text-center max-w-md space-y-4">
          <div className="w-14 h-14 rounded-full bg-surface border border-hairline flex items-center justify-center mx-auto text-muted">
            <ShieldCheck className="w-7 h-7 text-accent" />
          </div>
          <h1 className="font-serif text-2xl font-normal text-ink">No items in checkout</h1>
          <p className="text-xs text-muted leading-relaxed">
            Please add handcrafted products to your bag or load a demo product for the presentation.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row justify-center gap-3">
            <Button variant="primary" onClick={handleLoadDemoItem} className="flex items-center justify-center gap-2">
              <Sparkles className="w-4 h-4" />
              <span>Load Panipat Demo Order</span>
            </Button>
            <Link to="/catalog">
              <Button variant="outline">
                Browse Marketplace
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen text-ink py-10 lg:py-16">
      <SeoHead title="Secure Checkout | Direct Artisan Settlement" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Progress Step Indicator */}
        <div className="max-w-2xl mx-auto mb-10">
          <div className="flex items-center justify-between relative">
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-hairline -translate-y-1/2 z-0" />

            <div className="relative z-10 flex flex-col items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-mono font-semibold transition-colors ${
                  step === 'address'
                    ? 'bg-accent text-white ring-4 ring-accent/15'
                    : 'bg-emerald-600 text-white'
                }`}
              >
                1
              </div>
              <span className="text-[11px] font-semibold text-ink mt-1.5 uppercase tracking-wider">
                Shipping
              </span>
            </div>

            <div className="relative z-10 flex flex-col items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-mono font-semibold transition-colors ${
                  step === 'payment' || step === 'processing'
                    ? 'bg-accent text-white ring-4 ring-accent/15'
                    : 'bg-surface border border-hairline text-muted'
                }`}
              >
                2
              </div>
              <span className="text-[11px] font-semibold text-ink mt-1.5 uppercase tracking-wider">
                Payment
              </span>
            </div>

            <div className="relative z-10 flex flex-col items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-mono font-semibold transition-colors ${
                  step === 'success'
                    ? 'bg-emerald-600 text-white'
                    : 'bg-surface border border-hairline text-muted'
                }`}
              >
                3
              </div>
              <span className="text-[11px] font-semibold text-muted mt-1.5 uppercase tracking-wider">
                Confirmation
              </span>
            </div>
          </div>
        </div>

        {/* Processing Spinner Screen */}
        {step === 'processing' ? (
          <div className="max-w-md mx-auto py-16 text-center space-y-4 bg-surface border border-hairline rounded-lg p-8 shadow-sm">
            <div className="relative w-16 h-16 mx-auto flex items-center justify-center">
              <Loader2 className="w-12 h-12 text-accent animate-spin" />
            </div>
            <h2 className="font-serif text-2xl text-ink font-normal">Authorizing Direct Settlement...</h2>
            <p className="text-xs text-muted leading-relaxed">
              Verifying 7% platform fee and scheduling 93% net payout to the artisan's Panipat bank account.
            </p>
            <div className="pt-2 text-[11px] font-mono text-accent">
              Transacting ₹{breakdown.buyerTotal.toLocaleString()} • Zero Middleman Audit
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Step Form Column */}
            <div className="lg:col-span-7 bg-surface p-6 sm:p-8 rounded-lg border border-hairline shadow-sm">
              {step === 'address' && (
                <AddressStep
                  initialValues={shippingAddress || undefined}
                  onSubmit={handleAddressSubmit}
                />
              )}

              {step === 'payment' && (
                <PaymentStep
                  totalAmount={breakdown.buyerTotal}
                  onBack={() => setStep('address')}
                  onPay={handlePayment}
                  isProcessing={isProcessing}
                />
              )}
            </div>

            {/* Order Review & 7% Split Sidebar */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-surface p-6 rounded-lg border border-hairline shadow-sm space-y-4 text-xs">
                <div className="flex items-center justify-between border-b border-hairline pb-3">
                  <h3 className="font-serif text-base text-ink font-medium">Order Items ({items.length})</h3>
                  <Link to="/cart" className="text-accent hover:underline text-[11px]">
                    Edit Bag
                  </Link>
                </div>

                <div className="divide-y divide-hairline max-h-64 overflow-y-auto pr-1">
                  {items.map((item) => {
                    const product = PRODUCTS.find((p) => p.id === item.productId);
                    if (!product) return null;
                    const variant = product.variants.find((v) => v.id === item.variantId);
                    const price = variant ? variant.price : product.price;

                    return (
                      <div key={`${item.productId}-${item.variantId}-${item.color}`} className="py-3 flex gap-3 items-center">
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-12 h-12 rounded object-cover border border-hairline shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1.5">
                            <OriginSeal city={product.cityName} size="sm" />
                            <span className="text-[10px] text-muted truncate">
                              {product.cityName} Weavers
                            </span>
                          </div>
                          <p className="font-medium text-ink truncate mt-0.5">{product.name}</p>
                          <p className="text-muted text-[11px]">
                            Qty: {item.quantity} {variant && `• ${variant.label}`}
                          </p>
                        </div>
                        <span className="font-medium text-ink shrink-0 font-mono">
                          {formatRupee(price * item.quantity)}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Summary calculation */}
                <div className="border-t border-hairline pt-3 space-y-1.5 text-xs">
                  <div className="flex justify-between text-muted">
                    <span>Subtotal</span>
                    <span className="text-ink">{formatRupee(breakdown.grossAmount)}</span>
                  </div>
                  {breakdown.discount > 0 && (
                    <div className="flex justify-between text-emerald-700">
                      <span>Promo Discount</span>
                      <span>-{formatRupee(breakdown.discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-muted">
                    <span>Cluster Delivery</span>
                    <span>
                      {breakdown.shippingFee === 0 ? (
                        <span className="text-emerald-700 font-semibold uppercase">Free</span>
                      ) : (
                        formatRupee(breakdown.shippingFee)
                      )}
                    </span>
                  </div>
                  <div className="border-t border-hairline pt-2 flex justify-between text-sm font-semibold text-ink">
                    <span>Total Amount</span>
                    <span className="font-serif text-lg">{formatRupee(breakdown.buyerTotal)}</span>
                  </div>
                </div>

                {/* Explicit Transparency Ledger */}
                <div className="p-3 bg-background rounded border border-hairline space-y-2 mt-4">
                  <div className="flex justify-between items-center text-[11px] font-semibold uppercase text-ink">
                    <span>Where Your Money Goes</span>
                    <span className="text-emerald-700">93% to Maker</span>
                  </div>
                  <div className="h-1.5 w-full bg-hairline rounded-full overflow-hidden flex">
                    <div className="bg-emerald-600 h-full" style={{ width: '93%' }} />
                    <div className="bg-accent h-full" style={{ width: '7%' }} />
                  </div>
                  <div className="flex justify-between text-[11px] text-muted pt-1">
                    <span>Artisan Receives: <strong className="text-emerald-700 font-mono">{formatRupee(breakdown.makerPayout)}</strong></span>
                    <span>Platform Fee (7%): <span className="text-accent font-mono">{formatRupee(breakdown.commissionAmount)}</span></span>
                  </div>
                </div>

                <div className="text-[10px] text-muted flex items-center justify-center gap-1.5 pt-2">
                  <Lock className="w-3 h-3 text-emerald-700" />
                  <span>256-Bit Encrypted Simulated Transaction</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
