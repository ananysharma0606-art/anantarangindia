import React from 'react';
import { calculateCommissionBreakdown } from '@/lib/commission';
import { formatRupee } from '@/lib/utils';
import { ShieldCheck, ArrowRight } from 'lucide-react';

export interface CommissionExplainerProps {
  grossAmount?: number;
  discount?: number;
  className?: string;
  makerName?: string;
}

export const CommissionExplainer: React.FC<CommissionExplainerProps> = ({
  grossAmount = 1050,
  discount = 0,
  className,
  makerName = 'Artisan Maker Workshop',
}) => {
  // Real computation from tested mathematical function
  const breakdown = calculateCommissionBreakdown(grossAmount, discount, 0.07);

  // Percentages for visualization
  const makerPercent = 93;
  const platformPercent = 7;

  return (
    <div
      className={`bg-surface border border-hairline rounded-md p-5 text-left space-y-4 ${
        className || ''
      }`}
    >
      <div className="flex items-center justify-between border-b border-hairline pb-3">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-accent" strokeWidth={1.5} />
          <h3 className="font-serif text-base text-ink font-normal">How Your Payment Works</h3>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-wider text-muted font-medium bg-[#FAF7F0] px-2 py-0.5 rounded border border-hairline">
          Zero Middlemen Supply Chain
        </span>
      </div>

      <p className="text-xs text-muted leading-relaxed">
        Unlike traditional multi-tiered retail where distributors capture 60–75% of your money,
        Anantrang operates on a strict 7% digital maintenance fee. The remaining 93% is transferred
        directly to the maker&apos;s bank account.
      </p>

      {/* Visual Split Bar */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="text-emerald-800 font-semibold">
            {makerPercent}% Direct to {makerName} ({formatRupee(breakdown.makerPayout)})
          </span>
          <span className="text-muted">
            {platformPercent}% Platform Fee ({formatRupee(breakdown.commissionAmount)})
          </span>
        </div>

        <div className="w-full h-3 bg-hairline rounded-[2px] overflow-hidden flex">
          <div
            className="bg-emerald-700 h-full transition-all duration-500"
            style={{ width: `${makerPercent}%` }}
            title={`Maker Share: ${formatRupee(breakdown.makerPayout)}`}
          />
          <div
            className="bg-accent h-full transition-all duration-500"
            style={{ width: `${platformPercent}%` }}
            title={`Platform Fee: ${formatRupee(breakdown.commissionAmount)}`}
          />
        </div>
      </div>

      {/* Mathematical Flow Breakdown */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
        <div className="p-3 bg-background/60 rounded-[3px] border border-hairline/60">
          <span className="text-[10px] font-mono uppercase text-muted block mb-0.5">
            1. You Pay (Gross)
          </span>
          <span className="font-sans font-semibold text-sm text-ink block">
            {formatRupee(breakdown.buyerTotal)}
          </span>
          <span className="text-[10px] text-muted block mt-0.5">
            {breakdown.shippingFee === 0 ? 'Free cluster shipping' : `Includes ₹79 express courier`}
          </span>
        </div>

        <div className="p-3 bg-background/60 rounded-[3px] border border-hairline/60">
          <span className="text-[10px] font-mono uppercase text-muted block mb-0.5">
            2. Platform 7% Fee
          </span>
          <span className="font-sans font-semibold text-sm text-accent block">
            {formatRupee(breakdown.commissionAmount)}
          </span>
          <span className="text-[10px] text-muted block mt-0.5">
            Origin audits, server QA, support
          </span>
        </div>

        <div className="p-3 bg-[#F4F9F4] rounded-[3px] border border-emerald-200">
          <span className="text-[10px] font-mono uppercase text-emerald-800 block mb-0.5">
            3. Maker NEFT Credit
          </span>
          <span className="font-sans font-semibold text-sm text-emerald-900 block">
            {formatRupee(breakdown.makerPayout)}
          </span>
          <span className="text-[10px] text-emerald-700 block mt-0.5">
            Directly remitted to artisan
          </span>
        </div>
      </div>

      <div className="text-[11px] text-muted flex items-center gap-1.5 pt-1">
        <ArrowRight className="w-3.5 h-3.5 text-accent shrink-0" strokeWidth={1.5} />
        <span>
          A copy of this transparent breakdown is included in the shipment with your signed Origin
          Certificate.
        </span>
      </div>
    </div>
  );
};
