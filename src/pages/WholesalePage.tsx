import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { SeoHead } from '@/components/common/SeoHead';
import { WarpDivider } from '@/components/layout/WarpDivider';
import { OriginSeal } from '@/components/ui/OriginSeal';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useToast } from '@/components/ui/Toast';
import { useCartStore } from '@/hooks/useCartStore';
import { BulkQuoteModal } from '@/features/wholesale/BulkQuoteModal';
import { formatRupee } from '@/lib/utils';
import { calculateCommissionBreakdown } from '@/lib/commission';
import {
  Building2,
  Home,
  Truck,
  Sparkles,
  CheckCircle2,
  Hotel,
  Gift,
  HeartHandshake,
  Coins,
  FileCheck2,
  ShoppingBag,
  ArrowRight,
} from 'lucide-react';

interface CraftOrderItem {
  id: string;
  productId: string;
  name: string;
  city: string;
  category: string;
  retailPrice: number;
  image: string;
  specs: string;
  leadTime: string;
}

const ORDER_CATALOG: CraftOrderItem[] = [
  {
    id: 'w-pan-bed',
    productId: 'pan-001',
    name: 'Royal Panipat 400 TC Cotton Jacquard Bedsheet Set',
    city: 'Panipat',
    category: 'Home & Hospitality Bedding',
    retailPrice: 1299,
    image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=600&q=80',
    specs: '100% Long-Staple Combed Cotton • 130" Seamless Loom • Sateen Jacquard Damask',
    leadTime: 'In Stock • Dispatches in 24 hrs',
  },
  {
    id: 'w-pan-towel',
    productId: 'pan-004',
    name: 'Panipat Zero-Twist Honeycomb Waffle Bath Sheet (600 GSM)',
    city: 'Panipat',
    category: 'Bath Linen',
    retailPrice: 899,
    image: 'https://images.unsplash.com/photo-1616627547584-bf28cee262db?auto=format&fit=crop&w=600&q=80',
    specs: '600 GSM Combed Cotton • Quick-Dry Honeycomb Grid • Zero Linting in Commercial Wash',
    leadTime: 'In Stock • Dispatches in 24 hrs',
  },
  {
    id: 'w-mor-urli',
    productId: 'mor-001',
    name: 'Moradabad Hand-Hammered Heavy Brass Floating Urli (14")',
    city: 'Moradabad',
    category: 'Corporate & Festive Gifting',
    retailPrice: 2200,
    image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=600&q=80',
    specs: 'Virgin Brass Ingot Casting • Hand-Chiseled Scalloped Rim • Tarnishing Resistant Lacquer',
    leadTime: 'In Stock • Dispatches in 24 hrs',
  },
  {
    id: 'w-fir-glass',
    productId: 'fir-001',
    name: 'Firozabad Mouth-Blown Optic Ribbed Carafe & Tumbler Set',
    city: 'Firozabad',
    category: 'Dining & Executive Gifting',
    retailPrice: 1650,
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80',
    specs: 'Furnace Annealed Soda-Lime Glass • 1L Ribbed Carafe + 4 Tumblers • Dishwasher Safe',
    leadTime: 'In Stock • Dispatches in 24 hrs',
  },
];

export const WholesalePage: React.FC = () => {
  const { showToast } = useToast();
  const { addItem } = useCartStore();

  // Mode: 'regular' (1–14 pcs for homes/samples) or 'wholesale' (15–500+ pcs for B2B)
  const [orderMode, setOrderMode] = useState<'regular' | 'wholesale'>('wholesale');

  const [selectedItem, setSelectedItem] = useState<CraftOrderItem>(ORDER_CATALOG[0]);
  const [wholesaleQty, setWholesaleQty] = useState<number>(50);
  const [regularQty, setRegularQty] = useState<number>(1);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form state for direct inquiry / RFQ
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [inquiryType, setInquiryType] = useState('wholesale');
  const [inquiryProduct, setInquiryProduct] = useState('Panipat 400 TC Bedding Sets');
  const [inquiryQty, setInquiryQty] = useState('50');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [rfqSubmittedId, setRfqSubmittedId] = useState<string | null>(null);

  // Active quantity depending on mode
  const activeQuantity = orderMode === 'regular' ? regularQty : wholesaleQty;

  // Wholesale tiered discounts
  let discountRate = 0;
  if (orderMode === 'wholesale') {
    discountRate = 0.2; // 20% off for 15-49 pcs
    if (wholesaleQty >= 200) {
      discountRate = 0.38; // 38% off for 200+ pcs
    } else if (wholesaleQty >= 50) {
      discountRate = 0.3; // 30% off for 50-199 pcs
    }
  }

  const unitPrice =
    orderMode === 'wholesale'
      ? Math.round(selectedItem.retailPrice * (1 - discountRate))
      : selectedItem.retailPrice;

  const totalOrderPrice = unitPrice * activeQuantity;
  const showroomRetailValue = selectedItem.retailPrice * activeQuantity;
  const totalSavings =
    orderMode === 'wholesale'
      ? showroomRetailValue - totalOrderPrice
      : Math.round(selectedItem.retailPrice * 0.45 * activeQuantity); // Comparison vs traditional showroom markup

  // Split calculation
  const split = calculateCommissionBreakdown(totalOrderPrice);

  const handleAddToCart = () => {
    if (orderMode === 'regular') {
      addItem(selectedItem.productId, undefined, undefined, regularQty, 'regular');
      showToast(`Added ${regularQty}x ${selectedItem.name} (Regular Order) to bag!`, 'success');
    } else {
      addItem(
        selectedItem.productId,
        undefined,
        undefined,
        wholesaleQty,
        'wholesale',
        unitPrice
      );
      showToast(
        `Added ${wholesaleQty}x ${selectedItem.name} (Wholesale B2B • ${Math.round(
          discountRate * 100
        )}% Off) to bag!`,
        'success'
      );
    }
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !phone.trim()) {
      showToast('Please enter your name/organization and phone number', 'error');
      return;
    }
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      const prefix = inquiryType === 'wholesale' ? 'RFQ-B2B' : 'ORD-REG';
      const refId = `${prefix}-${Math.floor(1000 + Math.random() * 9000)}`;
      setRfqSubmittedId(refId);
      showToast(`Order request #${refId} registered with cluster coordinator!`, 'success');
    }, 600);
  };

  return (
    <div className="bg-background min-h-screen text-ink khadi-texture">
      <SeoHead
        title="Regular & Wholesale Orders | Direct from Indian Looms & Forges • Anantrang"
        description="Whether you need a single handloom bedsheet for your bedroom or 500 sets for a boutique hotel, order direct from master artisans in Panipat, Moradabad, and Varanasi."
      />

      {/* =========================================================================
          HERO: DUAL REGULAR & WHOLESALE PROCUREMENT
         ========================================================================= */}
      <section className="relative py-14 sm:py-20 border-b border-hairline bg-surface/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              
              {/* Dual Order Mode Selector Pill */}
              <div className="inline-flex p-1 rounded-full bg-[#EFECE4] border border-hairline shadow-inner">
                <button
                  type="button"
                  onClick={() => setOrderMode('regular')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                    orderMode === 'regular'
                      ? 'bg-ink text-background shadow-sm'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  <Home className="w-3.5 h-3.5" />
                  <span>Regular Orders (1–14 pcs for Homes)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setOrderMode('wholesale')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                    orderMode === 'wholesale'
                      ? 'bg-accent text-white shadow-sm'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Wholesale Orders (15+ pcs for B2B)</span>
                </button>
              </div>

              {/* Dynamic Headline Based on Mode */}
              {orderMode === 'regular' ? (
                <>
                  <h1 className="font-serif text-4xl sm:text-6xl font-normal tracking-tight text-ink leading-[1.08]">
                    From the city of weavers direct to your home.
                  </h1>
                  <p className="text-base sm:text-lg text-muted max-w-xl leading-relaxed">
                    Order individual handloom pieces for your personal home. Zero middlemen markups, authentic certified origin seals on every package, and 93% remitted directly to the artisan&apos;s bank.
                  </p>
                </>
              ) : (
                <>
                  <h1 className="font-serif text-4xl sm:text-6xl font-normal tracking-tight text-ink leading-[1.08]">
                    Loom-direct wholesale. Zero middlemen markups.
                  </h1>
                  <p className="text-base sm:text-lg text-muted max-w-xl leading-relaxed">
                    Furnish your boutique hotel, homestay, corporate gifting, or wedding trousseau straight from Panipat and Moradabad. Low MOQs from <strong>15 pieces</strong>, volume savings up to <strong>38%</strong>, and custom woven tags.
                  </p>
                </>
              )}

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a href="#configurator">
                  <Button variant="primary" size="lg" className="shadow-sm flex items-center gap-2">
                    <Coins className="w-4 h-4 text-highlight" />
                    <span>Configure {orderMode === 'regular' ? 'Regular' : 'Wholesale'} Order</span>
                  </Button>
                </a>

                {orderMode === 'wholesale' ? (
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => setIsModalOpen(true)}
                    className="border-hairline flex items-center gap-2"
                  >
                    <Sparkles className="w-4 h-4 text-accent" />
                    <span>Request Swatch &amp; RFQ</span>
                  </Button>
                ) : (
                  <Link to="/catalog">
                    <Button variant="outline" size="lg" className="border-hairline flex items-center gap-2">
                      <ShoppingBag className="w-4 h-4 text-accent" />
                      <span>Browse All 84 Handcrafted Items</span>
                    </Button>
                  </Link>
                )}
              </div>

              {/* 3 Core Guarantees */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-hairline/80 text-xs text-muted max-w-lg">
                <div>
                  <span className="font-serif text-2xl font-normal text-ink block">
                    {orderMode === 'regular' ? '1 Pc Min' : '15 Pcs'}
                  </span>
                  <span>{orderMode === 'regular' ? 'Single Piece Home Orders' : 'Low B2B Minimum Quantity'}</span>
                </div>
                <div>
                  <span className="font-serif text-2xl font-normal text-accent block">
                    {orderMode === 'regular' ? '₹0 Markup' : 'Up to 38%'}
                  </span>
                  <span>{orderMode === 'regular' ? 'Direct Maker Price' : 'Volume Loom Savings'}</span>
                </div>
                <div>
                  <span className="font-serif text-2xl font-normal text-emerald-800 block">
                    {orderMode === 'regular' ? 'Free >₹999' : '24h Swatch'}
                  </span>
                  <span>{orderMode === 'regular' ? 'Express SpeedPost Delivery' : 'Sample Fabric Courier'}</span>
                </div>
              </div>
            </div>

            {/* Right: Commercial Showcase Tile */}
            <div className="lg:col-span-5 relative">
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-hairline shadow-md bg-surface">
                <img
                  src="https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=1000&q=80"
                  alt="Panipat Textile Weave"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/85 via-dark/20 to-transparent" />
                <div className="absolute top-4 left-4 flex items-center gap-2">
                  <OriginSeal city="Panipat" isLaunchCity size="sm" />
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono uppercase bg-accent text-white font-bold">
                    {orderMode === 'regular' ? 'Retail Home Run' : 'Wholesale Mill Run'}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-white text-xs space-y-1">
                  <div className="font-serif text-lg font-medium">Panipat 400 TC Sateen Bedding Sets</div>
                  <p className="text-white/80 text-[11px]">
                    {orderMode === 'regular'
                      ? 'Delivered to 4,200+ homes across Delhi NCR, Mumbai, and Bengaluru with zero middleman markup.'
                      : 'Supplied directly to 180+ luxury hotels and resorts across Goa, Rajasthan, and Himachal Pradesh.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <WarpDivider withCenterGlyph />

      {/* =========================================================================
          SECTION 2: INTERACTIVE ORDER CONFIGURATOR & PRICING CALCULATOR
          Supports BOTH Regular (1-14 pcs) and Wholesale (15-500+ pcs) orders!
         ========================================================================= */}
      <section id="configurator" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          {/* Mode Switcher Buttons */}
          <div className="inline-flex p-1 rounded-full bg-surface border border-hairline shadow-sm">
            <button
              type="button"
              onClick={() => setOrderMode('regular')}
              className={`px-5 py-2 rounded-full text-xs font-semibold transition-all flex items-center gap-2 ${
                orderMode === 'regular'
                  ? 'bg-ink text-background shadow'
                  : 'text-muted hover:text-ink'
              }`}
            >
              <Home className="w-3.5 h-3.5" />
              <span>Regular Home Order (1–14 pcs)</span>
            </button>
            <button
              type="button"
              onClick={() => setOrderMode('wholesale')}
              className={`px-5 py-2 rounded-full text-xs font-semibold transition-all flex items-center gap-2 ${
                orderMode === 'wholesale'
                  ? 'bg-accent text-white shadow'
                  : 'text-muted hover:text-ink'
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>Wholesale Bulk Order (15+ pcs)</span>
            </button>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-ink tracking-tight pt-2">
            {orderMode === 'regular'
              ? 'Regular Direct Order Configurator'
              : 'Wholesale Volume Pricing Calculator'}
          </h2>
          <p className="text-sm text-muted">
            {orderMode === 'regular'
              ? 'Configure your single or sample order with direct artisan pricing and doorstep express delivery.'
              : 'Select your item and volume to view tiered mill-run discounts and direct weaver payouts.'}
          </p>
        </div>

        <div className="bg-surface rounded-xl border border-hairline p-6 sm:p-10 shadow-sm max-w-4xl mx-auto space-y-8">
          {/* 1. Select Craft Item */}
          <div className="space-y-3">
            <label className="block text-xs font-semibold uppercase tracking-wider text-muted">
              1. Select Handcrafted Product:
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {ORDER_CATALOG.map((item) => {
                const isSelected = item.id === selectedItem.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    className={`p-3 rounded-lg border text-left transition-all flex flex-col justify-between space-y-2 ${
                      isSelected
                        ? 'border-accent bg-accent/5 ring-1 ring-accent'
                        : 'border-hairline bg-background hover:border-muted'
                    }`}
                  >
                    <div className="aspect-[16/10] rounded overflow-hidden bg-surface border border-hairline">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-accent font-semibold block">
                        Made in {item.city}
                      </span>
                      <h4 className="font-serif text-xs font-medium text-ink line-clamp-1">
                        {item.name}
                      </h4>
                      <span className="text-xs font-mono font-bold text-ink block mt-1">
                        {formatRupee(item.retailPrice)}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Quantity Selector (Adapted for Mode) */}
          <div className="space-y-3 bg-background p-5 rounded-lg border border-hairline">
            <div className="flex justify-between items-center text-xs">
              <span className="font-semibold uppercase tracking-wider text-muted">
                {orderMode === 'regular'
                  ? 'Quantity (1 to 14 pieces for Home / Personal Use):'
                  : 'Order Quantity (15 to 500+ pieces for B2B / Hotels):'}
              </span>
              <span className="font-serif text-2xl font-bold text-ink font-mono">
                {activeQuantity} {activeQuantity === 1 ? 'piece' : 'pieces'}
              </span>
            </div>

            {orderMode === 'regular' ? (
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="inline-flex items-center border border-hairline rounded bg-surface">
                    <button
                      type="button"
                      onClick={() => setRegularQty((q) => Math.max(1, q - 1))}
                      disabled={regularQty <= 1}
                      className="px-3 py-1.5 text-ink hover:bg-background transition-colors text-sm font-bold disabled:opacity-40"
                    >
                      -
                    </button>
                    <span className="px-4 py-1.5 font-mono text-sm font-semibold text-ink min-w-[36px] text-center">
                      {regularQty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setRegularQty((q) => Math.min(14, q + 1))}
                      disabled={regularQty >= 14}
                      className="px-3 py-1.5 text-ink hover:bg-background transition-colors text-sm font-bold disabled:opacity-40"
                    >
                      +
                    </button>
                  </div>
                  <span className="text-xs text-muted">
                    Looking for 15+ pcs?{' '}
                    <button
                      type="button"
                      onClick={() => setOrderMode('wholesale')}
                      className="text-accent underline font-semibold"
                    >
                      Switch to Wholesale Mode
                    </button>{' '}
                    for up to 38% volume discount.
                  </span>
                </div>
                <div className="text-[11px] text-emerald-800 font-mono flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Doorstep SpeedPost delivery with authentic physical origin seal.</span>
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <input
                  type="range"
                  min="15"
                  max="500"
                  step="5"
                  value={wholesaleQty}
                  onChange={(e) => setWholesaleQty(Number(e.target.value))}
                  className="w-full accent-accent cursor-pointer"
                />
                <div className="flex justify-between text-[11px] text-muted font-mono">
                  <span>Tier 1: 15–49 pcs (20% Off)</span>
                  <span>Tier 2: 50–199 pcs (30% Off)</span>
                  <span>Tier 3: 200+ pcs (38% Off)</span>
                </div>
              </div>
            )}
          </div>

          {/* 3. Real-time Price & Payout Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 rounded-lg border border-accent/30 bg-accent/5">
            <div className="space-y-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-accent block">
                {orderMode === 'regular'
                  ? 'Direct Weaver Price Quotation'
                  : 'Wholesale Mill Run Quotation'}
              </span>
              <div className="space-y-1">
                <div className="text-xs text-muted">
                  {orderMode === 'regular' ? 'Direct Artisan Unit Price:' : 'Unit Wholesale Mill Price:'}
                </div>
                <div className="font-serif text-3xl font-bold text-ink">
                  {formatRupee(unitPrice)}{' '}
                  {orderMode === 'wholesale' && (
                    <span className="text-xs font-sans text-muted line-through font-normal">
                      {formatRupee(selectedItem.retailPrice)}
                    </span>
                  )}
                </div>
                {orderMode === 'wholesale' ? (
                  <span className="inline-block px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-100 text-emerald-800 border border-emerald-300">
                    Save {Math.round(discountRate * 100)}% Volume Discount
                  </span>
                ) : (
                  <span className="inline-block px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-100 text-emerald-800 border border-emerald-300">
                    0% Middleman Markups (Fair Trade)
                  </span>
                )}
              </div>
              <p className="text-xs text-muted pt-1">
                {selectedItem.specs}
              </p>
            </div>

            <div className="space-y-3 border-t md:border-t-0 md:border-l border-hairline pt-4 md:pt-0 md:pl-6 text-xs">
              <div className="flex justify-between text-muted">
                <span>Showroom Equivalent Value:</span>
                <span className="line-through">
                  {formatRupee(
                    orderMode === 'wholesale'
                      ? showroomRetailValue
                      : Math.round(selectedItem.retailPrice * 1.8 * regularQty)
                  )}
                </span>
              </div>
              <div className="flex justify-between text-emerald-800 font-semibold text-sm">
                <span>Your Total Savings:</span>
                <span>-{formatRupee(totalSavings)}</span>
              </div>
              <div className="border-t border-accent/20 pt-2 flex justify-between font-serif text-2xl font-bold text-ink">
                <span>
                  {orderMode === 'regular' ? 'Total Regular Order:' : 'Total Wholesale Order:'}
                </span>
                <span>{formatRupee(totalOrderPrice)}</span>
              </div>
              <div className="pt-2 text-[11px] space-y-1 text-muted border-t border-hairline/80">
                <div className="flex justify-between">
                  <span>93% Remitted to Weaver Workshop:</span>
                  <strong className="text-emerald-700 font-mono">{formatRupee(split.makerPayout)}</strong>
                </div>
                <div className="flex justify-between">
                  <span>7% Anantrang Audited Platform Fee:</span>
                  <span className="font-mono text-accent">{formatRupee(split.commissionAmount)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action CTAs: Add to Cart & RFQ */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
            <span className="text-xs text-muted flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-accent" />
              <span>
                {orderMode === 'regular'
                  ? totalOrderPrice >= 999
                    ? 'Qualified for Free Direct SpeedPost Delivery'
                    : 'Standard SpeedPost shipping: ₹79 (Free above ₹999)'
                  : 'Free cluster logistics container dispatch included for bulk orders'}
              </span>
            </span>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <Button
                variant="primary"
                onClick={handleAddToCart}
                className="w-full sm:w-auto flex items-center justify-center gap-2 shadow-sm"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>
                  {orderMode === 'regular'
                    ? `Add Regular Order (${activeQuantity} pc) to Bag`
                    : `Add Wholesale Order (${activeQuantity} pcs) to Bag`}
                </span>
              </Button>

              {orderMode === 'wholesale' && (
                <Button
                  variant="outline"
                  onClick={() => setIsModalOpen(true)}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 border-hairline"
                >
                  <FileCheck2 className="w-4 h-4 text-accent" />
                  <span>Lock Formal Quote</span>
                </Button>
              )}
            </div>
          </div>
        </div>
      </section>

      <WarpDivider withCenterGlyph />

      {/* =========================================================================
          SECTION 3: SIDE-BY-SIDE COMPARISON: REGULAR VS. WHOLESALE ORDERS
          Comprehensive clarity for university pitch & investors
         ========================================================================= */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-2">
          <span className="text-xs font-semibold text-accent uppercase tracking-wider">
            Clear Procurement Architecture
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-ink">
            Regular Orders vs. Wholesale Orders
          </h2>
          <p className="text-sm text-muted">
            Anantrang operates a unified platform architecture serving both individual homes and large institutions direct from the maker.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1: Regular Orders */}
          <div className="p-8 rounded-2xl border-2 border-hairline bg-surface space-y-6 shadow-sm relative">
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EFECE4] text-ink text-xs font-semibold">
                <Home className="w-3.5 h-3.5" />
                <span>Regular Orders (Retail)</span>
              </div>
              <span className="text-xs font-mono text-muted">From 1 Piece</span>
            </div>

            <div>
              <h3 className="font-serif text-2xl text-ink font-normal">For Homes &amp; Personal Living</h3>
              <p className="text-xs text-muted mt-1 leading-relaxed">
                Purchase single pieces directly from weaver workshops in Panipat, Moradabad, and Varanasi without paying 200–300% mall markups.
              </p>
            </div>

            <div className="space-y-3 pt-2 text-xs border-t border-hairline">
              <div className="flex justify-between py-1.5 border-b border-hairline/60">
                <span className="text-muted">Order Volume:</span>
                <strong className="text-ink">1 to 14 pieces</strong>
              </div>
              <div className="flex justify-between py-1.5 border-b border-hairline/60">
                <span className="text-muted">Pricing Model:</span>
                <strong className="text-ink">Direct-to-Consumer (D2C)</strong>
              </div>
              <div className="flex justify-between py-1.5 border-b border-hairline/60">
                <span className="text-muted">Packaging:</span>
                <strong className="text-ink">Eco-friendly individual craft bag + seal</strong>
              </div>
              <div className="flex justify-between py-1.5 border-b border-hairline/60">
                <span className="text-muted">Dispatch Speed:</span>
                <strong className="text-emerald-700">24 to 48 hours via SpeedPost</strong>
              </div>
              <div className="flex justify-between py-1.5 border-b border-hairline/60">
                <span className="text-muted">Returns:</span>
                <strong className="text-ink">7-Day doorstep craft return guarantee</strong>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-muted">Platform Commission:</span>
                <strong className="text-accent">Strictly 7% (93% to Artisan)</strong>
              </div>
            </div>

            <div className="pt-2">
              <Link to="/catalog">
                <Button variant="outline" className="w-full flex items-center justify-center gap-2">
                  <span>Browse Regular Catalog</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>

          {/* Card 2: Wholesale Orders */}
          <div className="p-8 rounded-2xl border-2 border-accent bg-accent/5 space-y-6 shadow-sm relative">
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent text-white text-xs font-semibold">
                <Building2 className="w-3.5 h-3.5" />
                <span>Wholesale &amp; Institutional (B2B)</span>
              </div>
              <span className="text-xs font-mono font-bold text-accent">15 to 500+ Pcs</span>
            </div>

            <div>
              <h3 className="font-serif text-2xl text-ink font-normal">For Hotels, Gifting &amp; Resellers</h3>
              <p className="text-xs text-muted mt-1 leading-relaxed">
                Contract commercial production runs directly with Panipat textile clusters and Moradabad brassware forges with tiered mill rates.
              </p>
            </div>

            <div className="space-y-3 pt-2 text-xs border-t border-accent/20">
              <div className="flex justify-between py-1.5 border-b border-accent/20">
                <span className="text-muted">Order Volume:</span>
                <strong className="text-ink">15 to 500+ pieces</strong>
              </div>
              <div className="flex justify-between py-1.5 border-b border-accent/20">
                <span className="text-muted">Pricing Model:</span>
                <strong className="text-emerald-800">Tiered Mill Rates (Up to 38% off)</strong>
              </div>
              <div className="flex justify-between py-1.5 border-b border-accent/20">
                <span className="text-muted">Custom Branding:</span>
                <strong className="text-ink">Woven hotel tags &amp; laser engraved logos</strong>
              </div>
              <div className="flex justify-between py-1.5 border-b border-accent/20">
                <span className="text-muted">Samples:</span>
                <strong className="text-emerald-700">Free 24h courier fabric swatch kit</strong>
              </div>
              <div className="flex justify-between py-1.5 border-b border-accent/20">
                <span className="text-muted">Tax Invoicing:</span>
                <strong className="text-ink">Full GST input credit invoices</strong>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-muted">Platform Commission:</span>
                <strong className="text-accent">Strictly 7% (93% to Artisan)</strong>
              </div>
            </div>

            <div className="pt-2">
              <Button
                variant="primary"
                onClick={() => setIsModalOpen(true)}
                className="w-full flex items-center justify-center gap-2"
              >
                <span>Request Custom B2B RFQ</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      <WarpDivider withCenterGlyph />

      {/* =========================================================================
          SECTION 4: FOUR USE CASES ACROSS BOTH CATEGORIES
         ========================================================================= */}
      <section className="py-20 bg-surface border-y border-hairline">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-semibold text-accent uppercase tracking-wider">
              Serving Both Homes and Enterprises
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-ink">
              Who We Fulfill For Across India
            </h2>
            <p className="text-xs text-muted">
              Direct procurement powered by certified master artisan clusters
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-xl border border-hairline bg-background space-y-3">
              <div className="w-10 h-10 rounded-full bg-accent/10 text-accent flex items-center justify-center">
                <Hotel className="w-5 h-5" />
              </div>
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-lg font-medium text-ink">Hotels &amp; Homestays</h3>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 font-bold">Wholesale</span>
              </div>
              <p className="text-xs text-muted leading-relaxed">
                400 TC combed cotton sateen bedsheets, honeycomb waffle bath sheets, and room-darkening door drapes from Panipat shuttle looms.
              </p>
              <span className="text-[11px] font-mono text-accent block pt-2">
                Panipat Weavers Guild
              </span>
            </div>

            <div className="p-6 rounded-xl border border-hairline bg-background space-y-3">
              <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center">
                <Gift className="w-5 h-5" />
              </div>
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-lg font-medium text-ink">Corporate &amp; Diwali Gifts</h3>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 font-bold">Wholesale</span>
              </div>
              <p className="text-xs text-muted leading-relaxed">
                Hand-hammered brass urlis and bells from Moradabad, optic mouth-blown glass carafes from Firozabad in bespoke presentation boxes.
              </p>
              <span className="text-[11px] font-mono text-emerald-800 block pt-2">
                Moradabad &amp; Firozabad
              </span>
            </div>

            <div className="p-6 rounded-xl border border-hairline bg-background space-y-3">
              <div className="w-10 h-10 rounded-full bg-amber-50 text-amber-800 flex items-center justify-center">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-lg font-medium text-ink">Weddings &amp; Trousseau</h3>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 font-bold">Wholesale</span>
              </div>
              <p className="text-xs text-muted leading-relaxed">
                Katan pure silk brocade dupattas from Varanasi, Jaipur Sanganeri blockprint cotton table runners, and bespoke favor packaging.
              </p>
              <span className="text-[11px] font-mono text-amber-900 block pt-2">
                Varanasi &amp; Jaipur Guilds
              </span>
            </div>

            <div className="p-6 rounded-xl border border-hairline bg-background space-y-3">
              <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-700 flex items-center justify-center">
                <Home className="w-5 h-5" />
              </div>
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-lg font-medium text-ink">Individual Living &amp; Decor</h3>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-stone-100 text-stone-700 font-bold">Regular</span>
              </div>
              <p className="text-xs text-muted leading-relaxed">
                Heirloom-grade king bedsheets, handcrafted brass accent pieces, and pure wool wraps bought one piece at a time for your home.
              </p>
              <span className="text-[11px] font-mono text-indigo-800 block pt-2">
                Panipat, Moradabad, Ludhiana
              </span>
            </div>
          </div>
        </div>
      </section>

      <WarpDivider withCenterGlyph />

      {/* =========================================================================
          SECTION 5: UNIFIED DIRECT ORDER & RFQ INQUIRY FORM
         ========================================================================= */}
      <section className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-surface p-8 sm:p-10 rounded-xl border border-hairline shadow-sm space-y-6 text-left">
          <div className="border-b border-hairline pb-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-accent">
              Direct Cluster Communication
            </span>
            <h2 className="font-serif text-3xl text-ink font-normal mt-1">
              Place an Order Inquiry or Request Samples
            </h2>
            <p className="text-xs text-muted mt-1">
              Connect directly with registered master workshops. Swatch samples and custom quotations delivered within 24 hours.
            </p>
          </div>

          {rfqSubmittedId ? (
            <div className="py-8 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-2xl text-ink font-medium">Inquiry #{rfqSubmittedId} Registered</h3>
              <p className="text-xs text-muted max-w-md mx-auto">
                Our Panipat &amp; cluster coordinators have received your request. Expect direct workshop follow-up on your contact number shortly.
              </p>
              <Button variant="outline" size="sm" onClick={() => setRfqSubmittedId(null)}>
                Submit Another Request
              </Button>
            </div>
          ) : (
            <form onSubmit={handleInquirySubmit} className="space-y-4">
              {/* Order Type Toggle in Form */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1.5">
                  Order Type *
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setInquiryType('regular')}
                    className={`py-2 px-3 rounded-lg border text-xs font-semibold text-center transition-all ${
                      inquiryType === 'regular'
                        ? 'border-ink bg-ink text-white'
                        : 'border-hairline bg-background text-muted hover:text-ink'
                    }`}
                  >
                    Regular Order / Sample (1–14 pcs)
                  </button>
                  <button
                    type="button"
                    onClick={() => setInquiryType('wholesale')}
                    className={`py-2 px-3 rounded-lg border text-xs font-semibold text-center transition-all ${
                      inquiryType === 'wholesale'
                        ? 'border-accent bg-accent text-white'
                        : 'border-hairline bg-background text-muted hover:text-ink'
                    }`}
                  >
                    Wholesale B2B / Institutional (15+ pcs)
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1">
                    {inquiryType === 'wholesale' ? 'Organization / Buyer Name *' : 'Your Name *'}
                  </label>
                  <Input
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder={
                      inquiryType === 'wholesale'
                        ? 'e.g. Oberoi Heritage Resort, Udaipur'
                        : 'e.g. Vikram Singhania'
                    }
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1">
                    Mobile / WhatsApp for Sample Tracking *
                  </label>
                  <Input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="98XXXXXXXX"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1">
                    Craft Specification / Item
                  </label>
                  <Input
                    value={inquiryProduct}
                    onChange={(e) => setInquiryProduct(e.target.value)}
                    placeholder="e.g. Panipat 400 TC Bedding Sets"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1">
                    Required Quantity
                  </label>
                  <Input
                    value={inquiryQty}
                    onChange={(e) => setInquiryQty(e.target.value)}
                    placeholder={inquiryType === 'wholesale' ? 'e.g. 50 sets' : 'e.g. 2 sets'}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-ink mb-1">
                  Email Address
                </label>
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="contact@example.com"
                />
              </div>

              <div className="pt-2">
                <Button
                  variant="primary"
                  size="lg"
                  type="submit"
                  isLoading={isSubmitting}
                  className="w-full flex items-center justify-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {inquiryType === 'wholesale'
                      ? 'Submit Wholesale RFQ & Request Free Swatch Kit'
                      : 'Submit Regular Order Inquiry & Check Delivery'}
                  </span>
                </Button>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* Quote Modal */}
      <BulkQuoteModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultProductName={selectedItem.name}
        defaultCity={selectedItem.city}
      />
    </div>
  );
};
