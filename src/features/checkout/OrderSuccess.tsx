import React from 'react';
import { Link } from 'react-router-dom';
import { Order } from '@/types/domain';
import { formatRupee } from '@/lib/utils';
import { CheckCircle2, PackageCheck, Printer, ArrowRight, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export interface OrderSuccessProps {
  order: Order;
}

export const OrderSuccess: React.FC<OrderSuccessProps> = ({ order }) => {
  return (
    <div className="max-w-3xl mx-auto space-y-8 text-left py-6">
      
      {/* Header Confirmation Card */}
      <div className="bg-surface border border-emerald-300 rounded-md p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 shrink-0">
            <CheckCircle2 className="w-6 h-6" strokeWidth={1.5} />
          </div>
          <div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-emerald-800 font-semibold">
              Payment Authorized &amp; Dispatched to Workshop
            </span>
            <h1 className="font-serif text-2xl sm:text-3xl text-ink font-normal leading-tight">
              Order Confirmed, {order.shippingAddress.fullName}
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-hairline text-xs font-mono">
          <div>
            <span className="text-muted block text-[10px]">Order Reference ID</span>
            <span className="font-semibold text-ink">{order.id}</span>
          </div>
          <div>
            <span className="text-muted block text-[10px]">Payment Method</span>
            <span className="font-semibold text-ink uppercase">{order.paymentMethod}</span>
          </div>
          <div>
            <span className="text-muted block text-[10px]">Total Remitted</span>
            <span className="font-semibold text-ink">{formatRupee(order.buyerTotal)}</span>
          </div>
          <div>
            <span className="text-muted block text-[10px]">Estimated Delivery</span>
            <span className="font-semibold text-emerald-800">3–4 Business Days</span>
          </div>
        </div>
      </div>

      {/* Artisan Workshop Dispatch Guarantee */}
      <div className="bg-surface border border-hairline rounded-md p-6 space-y-2 text-xs">
        <div className="flex items-center gap-2 text-emerald-800 font-semibold uppercase tracking-wider text-[11px]">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Authentic Handcrafted Origin Guarantee</span>
        </div>
        <p className="text-muted leading-relaxed">
          Your order has been routed directly to master weavers at Shiva Handloom Creations in Panipat. Every piece undergoes origin seal stamping and quality inspection prior to SpeedPost dispatch.
        </p>
      </div>

      {/* Tracking Stepper */}
      <div className="bg-surface border border-hairline rounded-md p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-hairline pb-3">
          <div className="flex items-center gap-2">
            <PackageCheck className="w-4 h-4 text-accent" strokeWidth={1.5} />
            <h3 className="font-serif text-base text-ink font-normal">Direct Loom Tracking Route</h3>
          </div>
          <span className="font-mono text-[11px] text-muted">
            Origin Hub: Panipat Old Tehsil
          </span>
        </div>

        <div className="space-y-4 relative pl-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-hairline text-xs">
          <div className="relative">
            <div className="absolute -left-6 top-1 w-3 h-3 rounded-full bg-emerald-600 ring-2 ring-emerald-100" />
            <p className="font-semibold text-ink">Order Placed &amp; Forwarded to Master Weaver</p>
            <p className="text-[11px] text-muted">Workshop is preparing items with signed City of Origin seal certificate.</p>
          </div>

          <div className="relative">
            <div className="absolute -left-6 top-1 w-3 h-3 rounded-full bg-muted/40" />
            <p className="font-semibold text-muted">Courier Dispatch: IndiaPost SpeedPost / Bluedart</p>
            <p className="text-[11px] text-muted">Direct hub pick-up in Panipat.</p>
          </div>

          <div className="relative">
            <div className="absolute -left-6 top-1 w-3 h-3 rounded-full bg-muted/40" />
            <p className="font-semibold text-muted">Doorstep Handover at {order.shippingAddress.city}</p>
            <p className="text-[11px] text-muted">Delivered to {order.shippingAddress.streetAddress}.</p>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
        <Button
          type="button"
          variant="secondary"
          size="md"
          leftIcon={<Printer className="w-4 h-4" strokeWidth={1.5} />}
          onClick={() => window.print()}
        >
          Print Invoice &amp; Certificate
        </Button>

        <div className="flex items-center gap-3">
          <Link to="/catalog">
            <Button variant="subtle" size="md">
              Continue Browsing
            </Button>
          </Link>
          <Link to="/maker-dashboard">
            <Button
              variant="primary"
              size="md"
              rightIcon={<ArrowRight className="w-4 h-4" strokeWidth={1.5} />}
            >
              Inspect in Maker Portal
            </Button>
          </Link>
        </div>
      </div>

    </div>
  );
};
