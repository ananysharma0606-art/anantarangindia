import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { PRODUCTS } from '@/data/products';
import { MAKERS } from '@/data/makers';
import { useCartStore } from '@/hooks/useCartStore';
import { useToast } from '@/components/ui/Toast';
import { OriginSeal } from '@/components/ui/OriginSeal';
import { Button } from '@/components/ui/Button';
import { ImageGallery } from '@/features/product/ImageGallery';
import { MakerCard } from '@/features/product/MakerCard';
import { VariantSelector } from '@/features/product/VariantSelector';
import { PincodeChecker } from '@/features/product/PincodeChecker';
import { ReviewList } from '@/features/product/ReviewList';
import { ProductCard } from '@/features/catalog/ProductCard';
import { BulkQuoteModal } from '@/features/wholesale/BulkQuoteModal';
import { calculateCommissionBreakdown } from '@/lib/commission';
import { formatRupee, calculateDiscount } from '@/lib/utils';
import { SeoHead } from '@/components/common/SeoHead';
import {
  ShoppingBag,
  Zap,
  Star,
  Truck,
  RotateCcw,
  ShieldCheck,
  ChevronRight,
  Info,
  Building2,
  Package,
} from 'lucide-react';

export const ProductDetailPage: React.FC = () => {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();
  const { addItem, setCartDrawerOpen } = useCartStore();
  const { showToast } = useToast();

  // Find product by id or slug
  const product = PRODUCTS.find((p) => p.id === productId || p.slug === productId) || PRODUCTS[0];

  // Find associated maker
  const maker = MAKERS.find((m) => m.id === product.makerId) || MAKERS[0];

  // State
  const [selectedVariantId, setSelectedVariantId] = useState<string | undefined>(
    product.variants?.[0]?.id
  );
  const [selectedColor, setSelectedColor] = useState<string | undefined>(
    product.colors?.[0]
  );
  const [quantity, setQuantity] = useState<number>(1);
  const [isAdding, setIsAdding] = useState(false);
  const [bulkModalOpen, setBulkModalOpen] = useState(false);

  // Compute active price depending on variant
  const selectedVariant = product.variants?.find((v) => v.id === selectedVariantId);
  const currentPrice = selectedVariant ? selectedVariant.price : product.price;
  const originalPrice = selectedVariant?.mrp || product.mrp;
  const discountPercent = calculateDiscount(currentPrice, originalPrice);

  // Commission breakdown for transparent display
  const breakdown = calculateCommissionBreakdown(currentPrice);

  // More from this city
  const moreFromCity = PRODUCTS.filter(
    (p) => p.cityId === product.cityId && p.id !== product.id
  ).slice(0, 4);

  const handleAddToCart = () => {
    setIsAdding(true);
    addItem(product.id, selectedVariant?.id, selectedColor, quantity);
    showToast(`Added "${product.name}" to your cart`, 'success');
    setTimeout(() => {
      setIsAdding(false);
      setCartDrawerOpen(true);
    }, 250);
  };

  const handleBuyNow = () => {
    addItem(product.id, selectedVariant?.id, selectedColor, quantity);
    navigate('/checkout');
  };

  return (
    <div className="bg-background min-h-screen text-ink pb-20">
      <SeoHead
        title={`${product.name} | Made in ${product.cityName} by ${maker.brandName}`}
        description={product.description}
      />

      {/* Breadcrumb Navigation */}
      <div className="border-b border-hairline bg-surface/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 text-xs text-muted flex items-center gap-1.5 overflow-x-auto">
          <Link to="/" className="hover:text-ink transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3 text-muted shrink-0" />
          <Link to={`/city/${product.cityId}`} className="hover:text-ink transition-colors">
            {product.cityName}
          </Link>
          <ChevronRight className="w-3 h-3 text-muted shrink-0" />
          <Link to={`/catalog?category=${product.category}`} className="hover:text-ink transition-colors capitalize">
            {product.category}
          </Link>
          <ChevronRight className="w-3 h-3 text-muted shrink-0" />
          <span className="text-ink font-medium truncate max-w-xs">{product.name}</span>
        </div>
      </div>

      {/* Main Product Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 lg:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Image Gallery */}
          <div className="lg:col-span-7 sticky top-24">
            <ImageGallery images={product.images} productName={product.name} />

            {/* Artisan Trust Banner under gallery */}
            <div className="mt-6 p-4 rounded-lg bg-surface border border-hairline grid grid-cols-3 gap-3 text-center text-xs">
              <div className="space-y-1">
                <Truck className="w-4 h-4 mx-auto text-accent" />
                <span className="font-medium text-ink block">Direct Dispatch</span>
                <span className="text-[11px] text-muted">From {product.cityName} cluster</span>
              </div>
              <div className="space-y-1">
                <ShieldCheck className="w-4 h-4 mx-auto text-emerald-600" />
                <span className="font-medium text-ink block">Origin Sealed</span>
                <span className="text-[11px] text-muted">Guild verified artisan</span>
              </div>
              <div className="space-y-1">
                <RotateCcw className="w-4 h-4 mx-auto text-muted" />
                <span className="font-medium text-ink block">7-Day Return</span>
                <span className="text-[11px] text-muted">Full craft refund</span>
              </div>
            </div>
          </div>

          {/* Right Column: Product Details & Actions */}
          <div className="lg:col-span-5 space-y-6">
            {/* Origin & Maker Badge Header */}
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <div className="flex items-center gap-2">
                <OriginSeal city={product.cityName} size="md" isLaunchCity={product.cityId === 'panipat'} />
                {product.cityId === 'panipat' ? (
                  <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 border border-emerald-200 rounded">
                    Phase 1 • Live Loom Dispatch
                  </span>
                ) : (
                  <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-800 border border-amber-200 rounded">
                    Phase 2 Pilot Preview
                  </span>
                )}
              </div>
              <Link
                to={`/catalog?maker=${maker.id}`}
                className="text-xs font-semibold text-accent hover:underline flex items-center gap-1"
              >
                <span>{maker.brandName}</span>
                <ChevronRight className="w-3 h-3" />
              </Link>
            </div>

            {/* Title & Rating */}
            <div>
              <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal text-ink leading-snug">
                {product.name}
              </h1>

              <div className="flex items-center gap-3 mt-3 text-xs">
                <div className="flex items-center text-highlight">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < Math.floor(product.rating)
                          ? 'fill-highlight text-highlight'
                          : 'fill-hairline text-hairline'
                      }`}
                    />
                  ))}
                  <span className="ml-1.5 font-bold text-ink">{product.rating.toFixed(1)}</span>
                </div>
                <span className="text-muted">•</span>
                <span className="text-muted">{product.reviewsCount} verified home reviews</span>
                <span className="text-muted">•</span>
                <span className="text-emerald-700 font-medium">In Stock at Workshop</span>
              </div>
            </div>

            {/* Price Presentation */}
            <div className="p-4 rounded-lg bg-surface border border-hairline space-y-2">
              <div className="flex items-baseline gap-3">
                <span className="font-serif text-3xl font-normal text-ink">
                  {formatRupee(currentPrice)}
                </span>
                {originalPrice > currentPrice && (
                  <>
                    <span className="text-sm text-muted line-through">
                      {formatRupee(originalPrice)}
                    </span>
                    <span className="text-xs font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                      Save {discountPercent}% Direct
                    </span>
                  </>
                )}
              </div>
              <p className="text-[11px] text-muted">
                Inclusive of all taxes. Free shipping on orders over ₹999.
              </p>

              {/* 7% Commission Transparency Snippet */}
              <div className="pt-2 border-t border-hairline/80 flex items-center justify-between text-xs">
                <span className="text-muted flex items-center gap-1">
                  <Info className="w-3.5 h-3.5 text-accent" />
                  <span>Transparent Price Split:</span>
                </span>
                <span className="text-ink">
                  <strong className="text-emerald-700">{formatRupee(breakdown.makerPayout)}</strong> to {maker.brandName} •{' '}
                  <span className="text-accent">{formatRupee(breakdown.commissionAmount)} (7%)</span> platform fee
                </span>
              </div>
            </div>

            {/* Variants & Colors */}
            {product.variants && product.variants.length > 0 && (
              <VariantSelector
                variants={product.variants}
                selectedVariantId={selectedVariantId}
                onSelectVariant={setSelectedVariantId}
                colors={product.colors}
                selectedColor={selectedColor}
                onSelectColor={setSelectedColor}
              />
            )}

            {/* Quantity Selector & CTA Buttons */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-4">
                <span className="text-xs font-semibold text-ink uppercase tracking-wider">Quantity:</span>
                <div className="inline-flex items-center border border-hairline rounded bg-surface">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-3 py-1.5 text-ink hover:bg-background transition-colors text-sm"
                    disabled={quantity <= 1}
                  >
                    -
                  </button>
                  <span className="px-3 py-1.5 text-xs font-mono font-medium text-ink min-w-[32px] text-center">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                    className="px-3 py-1.5 text-ink hover:bg-background transition-colors text-sm"
                    disabled={quantity >= 10}
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={handleAddToCart}
                  isLoading={isAdding}
                  className="w-full flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Bag</span>
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={handleBuyNow}
                  className="w-full flex items-center justify-center gap-2 border border-hairline"
                >
                  <Zap className="w-4 h-4 text-highlight" />
                  <span>Direct Buy Now</span>
                </Button>
              </div>
            </div>

            {/* Wholesale & Institutional Bulk Box */}
            <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200/90 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-amber-950 uppercase tracking-wider flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-amber-700" />
                  <span>Wholesale &amp; Bulk Procurement</span>
                </span>
                <span className="text-[10px] font-mono bg-amber-200/70 text-amber-900 px-2 py-0.5 rounded font-bold">
                  B2B Mill Rates
                </span>
              </div>
              <p className="text-xs text-amber-900 leading-relaxed">
                Procuring for hotels, homestays, wedding favors, or corporate hampers? Access direct master-loom tiered pricing with 24-hr fabric swatches:
              </p>
              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div className="p-2 rounded bg-white/80 border border-amber-200">
                  <div className="text-[10px] text-muted">15–49 pcs</div>
                  <div className="font-semibold text-ink font-mono">{formatRupee(Math.round(currentPrice * 0.85))}</div>
                  <div className="text-[10px] text-emerald-700 font-medium">15% off</div>
                </div>
                <div className="p-2 rounded bg-white/80 border border-amber-200">
                  <div className="text-[10px] text-muted">50–199 pcs</div>
                  <div className="font-semibold text-ink font-mono">{formatRupee(Math.round(currentPrice * 0.72))}</div>
                  <div className="text-[10px] text-emerald-700 font-medium">28% off</div>
                </div>
                <div className="p-2 rounded bg-white/80 border border-amber-200">
                  <div className="text-[10px] text-muted">200+ pcs</div>
                  <div className="font-semibold text-ink font-mono">{formatRupee(Math.round(currentPrice * 0.62))}</div>
                  <div className="text-[10px] text-emerald-700 font-medium">38% off</div>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    addItem(product.id, selectedVariantId, selectedColor, 15, 'wholesale', Math.round(currentPrice * 0.85));
                    showToast(`Added 15x ${product.name} (Wholesale Tier 1 • 15% off) to bag!`, 'success');
                  }}
                  className="w-full border-amber-300 bg-white hover:bg-amber-100/60 text-amber-950 font-medium text-xs py-2 flex items-center justify-center gap-1.5"
                >
                  <ShoppingBag className="w-3.5 h-3.5 text-amber-700" />
                  <span>Add Wholesale (15 pcs • 15% Off)</span>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setBulkModalOpen(true)}
                  className="w-full border-amber-300 bg-white hover:bg-amber-100/60 text-amber-950 font-medium text-xs py-2 flex items-center justify-center gap-1.5"
                >
                  <Package className="w-3.5 h-3.5 text-amber-700" />
                  <span>Request Custom RFQ / Swatch</span>
                </Button>
              </div>
            </div>

            {/* Pincode Delivery Estimator */}
            <PincodeChecker clusterCity={product.cityName} />

            {/* Maker Card */}
            <MakerCard maker={maker} />

            {/* Direct Provenance Journey Timeline */}
            <div className="p-4 rounded-lg bg-surface border border-hairline space-y-3 text-xs">
              <div className="flex items-center justify-between border-b border-hairline pb-2">
                <span className="font-semibold text-ink uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-accent" />
                  <span>Direct Loom-to-Living-Room Journey</span>
                </span>
                <span className="font-mono text-[10px] text-muted">No Middle Tier</span>
              </div>
              <div className="grid grid-cols-4 gap-2 text-center text-[10px]">
                <div className="space-y-1">
                  <div className="w-6 h-6 rounded-full bg-background border border-hairline flex items-center justify-center mx-auto text-ink font-mono font-bold">1</div>
                  <strong className="text-ink block">Panipat Loom</strong>
                  <span className="text-muted">Hand-inspected</span>
                </div>
                <div className="space-y-1">
                  <div className="w-6 h-6 rounded-full bg-background border border-hairline flex items-center justify-center mx-auto text-ink font-mono font-bold">2</div>
                  <strong className="text-ink block">Enzyme Wash</strong>
                  <span className="text-muted">Pre-shrunk</span>
                </div>
                <div className="space-y-1">
                  <div className="w-6 h-6 rounded-full bg-background border border-hairline flex items-center justify-center mx-auto text-ink font-mono font-bold">3</div>
                  <strong className="text-ink block">Postal Hub</strong>
                  <span className="text-muted">Cluster SpeedPost</span>
                </div>
                <div className="space-y-1">
                  <div className="w-6 h-6 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-800 flex items-center justify-center mx-auto font-mono font-bold">✓</div>
                  <strong className="text-emerald-800 block">Your Home</strong>
                  <span className="text-emerald-700">7-Day Craft Refund</span>
                </div>
              </div>
            </div>

            {/* Description & Technical Specs */}
            <div className="pt-4 border-t border-hairline space-y-4">
              <div>
                <h3 className="text-xs font-semibold text-ink uppercase tracking-wider mb-2">
                  Artisan Narrative & Craft Description
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Technical Specifications Table */}
              <div className="border border-hairline rounded-lg overflow-hidden bg-surface text-xs">
                <div className="p-3 bg-background border-b border-hairline font-semibold text-ink uppercase tracking-wider text-[11px]">
                  Technical Craft Specifications
                </div>
                <div className="divide-y divide-hairline">
                  <div className="p-3 flex justify-between">
                    <span className="text-muted">Origin City</span>
                    <span className="font-medium text-ink">{product.cityName}</span>
                  </div>
                  <div className="p-3 flex justify-between">
                    <span className="text-muted">Craft Lineage</span>
                    <span className="font-medium text-ink">{product.craftLineage}</span>
                  </div>
                  {Object.entries(product.specifications).map(([key, val]) => (
                    <div key={key} className="p-3 flex justify-between">
                      <span className="text-muted">{key}</span>
                      <span className="font-medium text-ink text-right max-w-xs">{val}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Reviews Section */}
            <ReviewList reviews={product.reviews || []} overallRating={product.rating} />
          </div>
        </div>

        {/* More from this City */}
        {moreFromCity.length > 0 && (
          <div className="mt-20 pt-12 border-t border-hairline">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-xs font-semibold text-accent uppercase tracking-wider">
                  Cluster Discovery
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl text-ink font-normal mt-0.5">
                  More handcrafted in {product.cityName}
                </h2>
              </div>
              <Link
                to={`/city/${product.cityId}`}
                className="text-xs font-semibold text-accent hover:underline flex items-center gap-1"
              >
                <span>View all {product.cityName} items</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {moreFromCity.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        )}
      </div>

      <BulkQuoteModal
        isOpen={bulkModalOpen}
        onClose={() => setBulkModalOpen(false)}
        defaultProductName={product.name}
        defaultCity={product.cityName}
      />
    </div>
  );
};
