import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { formatRupee } from '@/lib/utils';
import { QrCode, CreditCard, Building2, Banknote, ShieldCheck } from 'lucide-react';

export type PaymentMethod = 'upi' | 'card' | 'netbanking' | 'cod';

export interface PaymentStepProps {
  totalAmount: number;
  onBack: () => void;
  onPay: (method: PaymentMethod, details: Record<string, string>) => void;
  isProcessing: boolean;
}

export const PaymentStep: React.FC<PaymentStepProps> = ({
  totalAmount,
  onBack,
  onPay,
  isProcessing,
}) => {
  const [method, setMethod] = useState<PaymentMethod>('upi');
  const [upiId, setUpiId] = useState('ananya@okhdfcbank');
  const [cardNumber, setCardNumber] = useState('4532 8912 3456 7890');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvv, setCardCvv] = useState('432');
  const [selectedBank, setSelectedBank] = useState('HDFC');

  const handlePayClick = () => {
    const details: Record<string, string> = {};
    if (method === 'upi') details.upiId = upiId;
    if (method === 'card') details.cardLast4 = cardNumber.slice(-4);
    if (method === 'netbanking') details.bank = selectedBank;
    onPay(method, details);
  };

  return (
    <div className="space-y-6 text-left">
      <div className="flex items-center justify-between border-b border-hairline pb-4">
        <div>
          <h2 className="font-serif text-2xl text-ink font-normal">2. Payment Method</h2>
          <p className="text-xs text-muted">
            Simulated settlement gateway (No real money charged)
          </p>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-emerald-800 bg-emerald-50 border border-emerald-200/60 px-2 py-1 rounded-[3px]">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" strokeWidth={1.5} />
          <span>256-bit Encrypted</span>
        </div>
      </div>

      {/* Tabs / Options */}
      <div className="space-y-3">
        {/* UPI */}
        <div
          onClick={() => setMethod('upi')}
          className={`p-4 rounded-md border cursor-pointer transition-all ${
            method === 'upi' ? 'border-accent bg-surface ring-1 ring-accent' : 'border-hairline bg-surface hover:border-muted/40'
          }`}
        >
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="radio"
                name="paymentMethod"
                checked={method === 'upi'}
                onChange={() => setMethod('upi')}
                className="accent-accent"
              />
              <div>
                <span className="font-medium text-sm text-ink block">
                  UPI (QR Code / Virtual Payment Address)
                </span>
                <span className="text-[11px] text-muted">GPay, PhonePe, Paytm, BHIM UPI</span>
              </div>
            </label>
            <QrCode className="w-5 h-5 text-muted" strokeWidth={1.5} />
          </div>

          {method === 'upi' && (
            <div className="mt-4 pt-4 border-t border-hairline grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
              {/* Dummy QR */}
              <div className="p-3 bg-background/50 rounded-md border border-hairline text-center space-y-2">
                <div className="w-32 h-32 mx-auto bg-white p-2 rounded border border-hairline shadow-subtle flex items-center justify-center">
                  <svg className="w-full h-full text-ink" viewBox="0 0 100 100" fill="currentColor">
                    <rect x="5" y="5" width="25" height="25" rx="2" fill="none" stroke="currentColor" strokeWidth="5" />
                    <rect x="12" y="12" width="11" height="11" />
                    <rect x="70" y="5" width="25" height="25" rx="2" fill="none" stroke="currentColor" strokeWidth="5" />
                    <rect x="77" y="12" width="11" height="11" />
                    <rect x="5" y="70" width="25" height="25" rx="2" fill="none" stroke="currentColor" strokeWidth="5" />
                    <rect x="12" y="77" width="11" height="11" />
                    <rect x="42" y="10" width="12" height="20" />
                    <rect x="38" y="42" width="24" height="24" />
                    <rect x="10" y="42" width="20" height="12" />
                    <rect x="70" y="42" width="20" height="12" />
                    <rect x="42" y="72" width="12" height="18" />
                  </svg>
                </div>
                <span className="text-[10px] font-mono text-muted uppercase block">
                  Scan with any UPI application
                </span>
              </div>

              {/* VPA ID */}
              <div className="space-y-3">
                <Input
                  label="Or Enter UPI VPA ID:"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  placeholder="name@okhdfcbank"
                  helperText="Instant approval simulation supported."
                />
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  className="w-full"
                  onClick={handlePayClick}
                  isLoading={isProcessing}
                >
                  Simulate Instant UPI Approval
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Card */}
        <div
          onClick={() => setMethod('card')}
          className={`p-4 rounded-md border cursor-pointer transition-all ${
            method === 'card' ? 'border-accent bg-surface ring-1 ring-accent' : 'border-hairline bg-surface hover:border-muted/40'
          }`}
        >
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="radio"
                name="paymentMethod"
                checked={method === 'card'}
                onChange={() => setMethod('card')}
                className="accent-accent"
              />
              <div>
                <span className="font-medium text-sm text-ink block">
                  Credit / Debit Card (RuPay, Visa, Mastercard)
                </span>
                <span className="text-[11px] text-muted">All Indian bank cards supported</span>
              </div>
            </label>
            <CreditCard className="w-5 h-5 text-muted" strokeWidth={1.5} />
          </div>

          {method === 'card' && (
            <div className="mt-4 pt-4 border-t border-hairline space-y-3 max-w-md">
              <Input
                label="Card Number"
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
                maxLength={19}
              />
              <div className="grid grid-cols-2 gap-3">
                <Input
                  label="Expiry (MM/YY)"
                  value={cardExpiry}
                  onChange={(e) => setCardExpiry(e.target.value)}
                  maxLength={5}
                />
                <Input
                  label="CVV"
                  type="password"
                  value={cardCvv}
                  onChange={(e) => setCardCvv(e.target.value)}
                  maxLength={4}
                />
              </div>
            </div>
          )}
        </div>

        {/* Net Banking */}
        <div
          onClick={() => setMethod('netbanking')}
          className={`p-4 rounded-md border cursor-pointer transition-all ${
            method === 'netbanking' ? 'border-accent bg-surface ring-1 ring-accent' : 'border-hairline bg-surface hover:border-muted/40'
          }`}
        >
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="radio"
                name="paymentMethod"
                checked={method === 'netbanking'}
                onChange={() => setMethod('netbanking')}
                className="accent-accent"
              />
              <div>
                <span className="font-medium text-sm text-ink block">Net Banking</span>
                <span className="text-[11px] text-muted">HDFC, SBI, ICICI, Axis Bank</span>
              </div>
            </label>
            <Building2 className="w-5 h-5 text-muted" strokeWidth={1.5} />
          </div>

          {method === 'netbanking' && (
            <div className="mt-3 pt-3 border-t border-hairline flex flex-wrap gap-2 text-xs">
              {['HDFC', 'State Bank of India', 'ICICI Bank', 'Axis Bank', 'Kotak'].map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setSelectedBank(b)}
                  className={`px-3 py-1.5 rounded-[3px] border font-medium ${
                    selectedBank === b ? 'border-accent bg-accent-subtle text-accent' : 'border-hairline text-muted'
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Cash on Delivery */}
        <div
          onClick={() => setMethod('cod')}
          className={`p-4 rounded-md border cursor-pointer transition-all ${
            method === 'cod' ? 'border-accent bg-surface ring-1 ring-accent' : 'border-hairline bg-surface hover:border-muted/40'
          }`}
        >
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="radio"
                name="paymentMethod"
                checked={method === 'cod'}
                onChange={() => setMethod('cod')}
                className="accent-accent"
              />
              <div>
                <span className="font-medium text-sm text-ink block">Cash on Delivery (COD)</span>
                <span className="text-[11px] text-muted">Pay at doorstep via cash or mobile UPI</span>
              </div>
            </label>
            <Banknote className="w-5 h-5 text-muted" strokeWidth={1.5} />
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="pt-4 border-t border-hairline flex items-center justify-between">
        <Button type="button" variant="subtle" onClick={onBack}>
          ← Back to Address
        </Button>
        <Button
          type="button"
          variant="primary"
          size="lg"
          onClick={handlePayClick}
          isLoading={isProcessing}
        >
          Authorize {formatRupee(totalAmount)} &amp; Place Order →
        </Button>
      </div>
    </div>
  );
};
