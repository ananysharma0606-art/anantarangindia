import React, { useState, useEffect } from 'react';
import { useAuthStore } from '@/hooks/useAuthStore';
import { getMakerOrders, updateOrderStatus } from '@/api/orders';
import { PRODUCTS } from '@/data/products';
import { MAKERS } from '@/data/makers';
import { Order, OrderStatus, Product } from '@/types/domain';
import { RevenueChart, MonthlyRevenueData } from '@/features/maker-dashboard/RevenueChart';
import { OrdersTable } from '@/features/maker-dashboard/OrdersTable';
import { AddProductModal } from '@/features/maker-dashboard/AddProductModal';
import { OriginSeal } from '@/components/ui/OriginSeal';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { formatRupee } from '@/lib/utils';
import { SeoHead } from '@/components/common/SeoHead';
import {
  Plus,
  Landmark,
  ShieldCheck,
  Star,
  ArrowUpRight,
  ExternalLink,
} from 'lucide-react';
import { Link } from 'react-router-dom';

const MOCK_REVENUE_SERIES: MonthlyRevenueData[] = [
  { month: 'Jun 26', gross: 38000, netPayout: 35340, commission: 2660 },
  { month: 'Jul 26', gross: 44500, netPayout: 41385, commission: 3115 },
  { month: 'Aug 26', gross: 52000, netPayout: 48360, commission: 3640 },
  { month: 'Sep 26', gross: 68000, netPayout: 63240, commission: 4760 },
  { month: 'Oct 26', gross: 92000, netPayout: 85560, commission: 6440 },
  { month: 'Nov 26', gross: 153700, netPayout: 142941, commission: 10759 },
];

export const MakerDashboardPage: React.FC = () => {
  const { currentUser, loginAsMaker, loginAsBuyer } = useAuthStore();

  // Active maker record
  const makerId = currentUser.makerId || 'shiva_creations';
  const maker = MAKERS.find((m) => m.id === makerId) || MAKERS[0];

  const [orders, setOrders] = useState<Order[]>([]);
  const [makerProducts, setMakerProducts] = useState<Product[]>([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  useEffect(() => {
    async function loadData() {
      try {
        const orderList = await getMakerOrders();
        setOrders(orderList);
        const prods = PRODUCTS.filter((p) => p.makerId === maker.id || p.cityId === maker.cityId);
        setMakerProducts(prods);
      } catch (err) {
        console.error('Failed to load maker data', err);
      }
    }
    loadData();
  }, [maker.id, maker.cityId]);

  const handleStatusChange = async (orderId: string, newStatus: OrderStatus) => {
    await updateOrderStatus(orderId, newStatus);
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    );
  };

  const handleProductCreated = (newProd: Product) => {
    setMakerProducts((prev) => [newProd, ...prev]);
  };

  // KPI aggregates
  const totalGross = MOCK_REVENUE_SERIES.reduce((acc, i) => acc + i.gross, 0);
  const totalNet = MOCK_REVENUE_SERIES.reduce((acc, i) => acc + i.netPayout, 0);
  const totalCommission = MOCK_REVENUE_SERIES.reduce((acc, i) => acc + i.commission, 0);

  return (
    <div className="bg-background min-h-screen text-ink py-8 lg:py-12">
      <SeoHead
        title={`Artisan Portal | ${maker.brandName} (${maker.cityName})`}
        description="Direct maker dashboard on Anantrang. Monitor daily loom production, order dispatches, 7% commission deductions, and direct bank settlement."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Top Header Card */}
        <div className="bg-surface p-6 sm:p-8 rounded-lg border border-hairline shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <img
                src={maker.avatarUrl}
                alt={maker.founderName}
                className="w-16 h-16 rounded-full object-cover border-2 border-hairline shrink-0"
              />
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="font-serif text-2xl sm:text-3xl text-ink font-normal">
                    {maker.brandName}
                  </h1>
                  <OriginSeal city={maker.cityName} size="sm" />
                  <Badge variant="accent">Launch City Guild</Badge>
                </div>
                <p className="text-xs text-muted">
                  Lead Artisan: <strong>{maker.founderName}</strong> • Est. {maker.yearEstablished} ({new Date().getFullYear() - maker.yearEstablished} years on the loom)
                </p>
                <p className="text-xs text-muted max-w-xl">
                  {maker.workshopAddress}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button
                variant="primary"
                onClick={() => setIsAddModalOpen(true)}
                className="flex items-center gap-2 shadow-sm"
              >
                <Plus className="w-4 h-4" />
                <span>Publish New Item</span>
              </Button>

              {currentUser.role !== 'maker' ? (
                <Button variant="outline" size="sm" onClick={() => loginAsMaker('shiva_creations')}>
                  Switch to Maker View
                </Button>
              ) : (
                <Button variant="subtle" size="sm" onClick={loginAsBuyer} className="text-xs text-muted">
                  Switch to Buyer Mode
                </Button>
              )}
            </div>
          </div>

          {/* Masked Settlement Account Note */}
          <div className="mt-6 pt-4 border-t border-hairline flex flex-wrap items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-2 text-ink">
              <Landmark className="w-4 h-4 text-accent" />
              <span>
                Direct NEFT Settlement Account: <strong className="font-mono">{maker.bankAccountMasked}</strong>
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-emerald-700 font-medium">
              <ShieldCheck className="w-4 h-4" />
              <span>Zero-Middleman Audit Certified • 48-Hour Auto Payouts</span>
            </div>
          </div>
        </div>

        {/* 5 KPI Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="p-4 rounded-lg bg-surface border border-hairline shadow-sm space-y-1">
            <span className="text-[11px] font-semibold text-muted uppercase tracking-wider block">
              Gross Loom Sales
            </span>
            <div className="font-serif text-2xl font-normal text-ink">
              {formatRupee(totalGross)}
            </div>
            <span className="text-[10px] text-emerald-700 flex items-center gap-0.5">
              <ArrowUpRight className="w-3 h-3" /> +28% festive lift
            </span>
          </div>

          <div className="p-4 rounded-lg bg-emerald-50/70 border border-emerald-200 shadow-sm space-y-1">
            <span className="text-[11px] font-semibold text-emerald-900 uppercase tracking-wider block">
              Net Paid to Artisan (93%)
            </span>
            <div className="font-serif text-2xl font-bold text-emerald-800">
              {formatRupee(totalNet)}
            </div>
            <span className="text-[10px] text-emerald-700 block">
              Direct to SBI Panipat
            </span>
          </div>

          <div className="p-4 rounded-lg bg-surface border border-hairline shadow-sm space-y-1">
            <span className="text-[11px] font-semibold text-accent uppercase tracking-wider block">
              Anantrang Fee (7%)
            </span>
            <div className="font-serif text-2xl font-normal text-accent">
              {formatRupee(totalCommission)}
            </div>
            <span className="text-[10px] text-muted block">
              Payment gateway + logistics
            </span>
          </div>

          <div className="p-4 rounded-lg bg-surface border border-hairline shadow-sm space-y-1">
            <span className="text-[11px] font-semibold text-muted uppercase tracking-wider block">
              Direct Orders
            </span>
            <div className="font-serif text-2xl font-normal text-ink">
              {maker.totalOrdersFulfilled + orders.length}
            </div>
            <span className="text-[10px] text-muted block">
              Homes across 42 Indian cities
            </span>
          </div>

          <div className="p-4 rounded-lg bg-surface border border-hairline shadow-sm space-y-1">
            <span className="text-[11px] font-semibold text-muted uppercase tracking-wider block">
              Artisan Guild Rating
            </span>
            <div className="font-serif text-2xl font-normal text-ink flex items-center gap-1.5">
              <span>{maker.rating.toFixed(1)}</span>
              <Star className="w-5 h-5 text-highlight fill-highlight" />
            </div>
            <span className="text-[10px] text-muted block">
              Based on verified customer appraisals
            </span>
          </div>
        </div>

        {/* Financial Flow Section: Recharts Monthly Breakdown */}
        <div className="bg-surface p-6 sm:p-8 rounded-lg border border-hairline shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-hairline pb-4">
            <div>
              <h2 className="font-serif text-xl sm:text-2xl text-ink font-normal">
                Monthly Net Earnings & 7% Commission Split
              </h2>
              <p className="text-xs text-muted mt-0.5">
                Every rupee transparently audited: 93% settled to maker, strictly 7% retained by Anantrang.
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs font-mono">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-emerald-700 inline-block" />
                <span>Net Payout (93%)</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-accent inline-block" />
                <span>Anantrang (7%)</span>
              </span>
            </div>
          </div>

          <RevenueChart data={MOCK_REVENUE_SERIES} />
        </div>

        {/* Live Orders Table */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-serif text-xl sm:text-2xl text-ink font-normal">
                Workshop Order Ledger
              </h2>
              <p className="text-xs text-muted mt-0.5">
                Real-time buyer orders dispatched via the Panipat Postal Hub
              </p>
            </div>
            <Badge variant="outline">
              {orders.length} Active Orders
            </Badge>
          </div>

          <OrdersTable orders={orders} onStatusChange={handleStatusChange} />
        </div>

        {/* Live Product Catalog of this Maker */}
        <div className="bg-surface p-6 sm:p-8 rounded-lg border border-hairline shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-hairline pb-4">
            <div>
              <h2 className="font-serif text-xl sm:text-2xl text-ink font-normal">
                Live Handcrafted Catalog ({makerProducts.length})
              </h2>
              <p className="text-xs text-muted mt-0.5">
                Certified items active on Anantrang carrying the official "Made in {maker.cityName}" origin seal
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsAddModalOpen(true)}
              className="flex items-center gap-1 text-xs"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Product</span>
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {makerProducts.slice(0, 8).map((prod) => (
              <div
                key={prod.id}
                className="p-3.5 rounded border border-hairline bg-background flex flex-col justify-between space-y-3 group hover:border-accent/40 transition-all"
              >
                <div className="space-y-2">
                  <div className="aspect-[4/3] rounded overflow-hidden border border-hairline bg-surface relative">
                    <img
                      src={prod.images[0]}
                      alt={prod.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-2 left-2">
                      <OriginSeal city={prod.cityName} size="sm" />
                    </div>
                  </div>
                  <h3 className="font-serif text-sm font-medium text-ink line-clamp-1">
                    {prod.name}
                  </h3>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-serif font-semibold text-ink">{formatRupee(prod.price)}</span>
                    <span className="text-[11px] text-emerald-700 font-medium">93% to Workshop</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-hairline flex items-center justify-between text-[11px]">
                  <span className="text-muted">Direct from Loom</span>
                  <Link
                    to={`/product/${prod.id}`}
                    className="text-accent font-medium hover:underline flex items-center gap-0.5"
                  >
                    <span>View Live</span>
                    <ExternalLink className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Add Product Modal */}
      <AddProductModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onProductCreated={handleProductCreated}
      />
    </div>
  );
};
