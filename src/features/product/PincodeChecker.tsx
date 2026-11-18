import React, { useState } from 'react';
import { usePincode } from '@/hooks/usePincode';
import { Truck, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export interface PincodeCheckerProps {
  clusterCity: string;
}

export const PincodeChecker: React.FC<PincodeCheckerProps> = ({ clusterCity }) => {
  const [pincodeInput, setPincodeInput] = useState('');
  const { checkPincode, loading, result, error } = usePincode(clusterCity);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    checkPincode(pincodeInput);
  };

  return (
    <div className="space-y-3 pt-4 border-t border-hairline text-left">
      <div className="flex items-center gap-2">
        <Truck className="w-4 h-4 text-accent" strokeWidth={1.5} />
        <span className="font-mono text-[11px] uppercase tracking-wider text-muted font-medium">
          Direct Workshop Delivery Check
        </span>
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2 max-w-sm">
        <input
          type="text"
          maxLength={6}
          placeholder="Enter 6-digit Pincode (e.g. 110001)"
          value={pincodeInput}
          onChange={(e) => setPincodeInput(e.target.value.replace(/\D/g, ''))}
          className="flex-1 bg-surface border border-hairline rounded-md px-3 py-1.5 text-xs text-ink placeholder:text-muted/60 focus:outline-none focus:border-accent"
        />
        <Button type="submit" variant="secondary" size="sm" isLoading={loading}>
          Check
        </Button>
      </form>

      {error && <p className="text-xs text-rose-600">{error}</p>}

      {result && (
        <div className="bg-[#FAF7F0] border border-hairline rounded-[3px] p-3 space-y-1 text-xs">
          <div className="flex items-center gap-1.5 font-medium text-emerald-800">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" strokeWidth={1.5} />
            <span>Serviceable to {result.pincode} via {result.courierPartner}</span>
          </div>
          <p className="text-[11px] text-muted leading-relaxed">
            Dispatched directly from {result.originHub}. Estimated delivery in{' '}
            <strong className="text-ink">{result.estimatedDays}</strong>. Cash on Delivery is
            available.
          </p>
        </div>
      )}

      {!result && !error && (
        <p className="text-[11px] text-muted">
          Direct express shipping to all 19,000+ Indian postal codes via IndiaPost SpeedPost &amp; Bluedart.
        </p>
      )}
    </div>
  );
};
