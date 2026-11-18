import React, { useState } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { OriginSeal } from '@/components/ui/OriginSeal';
import { useToast } from '@/components/ui/Toast';
import { Building2, Truck, CheckCircle2 } from 'lucide-react';

export interface BulkQuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultProductName?: string;
  defaultCity?: string;
}

export const BulkQuoteModal: React.FC<BulkQuoteModalProps> = ({
  isOpen,
  onClose,
  defaultProductName,
  defaultCity = 'Panipat',
}) => {
  const { showToast } = useToast();

  const [companyName, setCompanyName] = useState('');
  const [buyerType, setBuyerType] = useState('hotel');
  const [productType, setProductType] = useState(
    defaultProductName || '400 TC Combed Cotton Bedsheet Sets'
  );
  const [quantity, setQuantity] = useState('50');
  const [contactName, setContactName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRfq, setSubmittedRfq] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName.trim() || !phone.trim()) {
      showToast('Please provide your organization name and phone number', 'error');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      const rfqId = `RFQ-${defaultCity.toUpperCase().slice(0, 3)}-${Math.floor(1000 + Math.random() * 9000)}`;
      setSubmittedRfq(rfqId);
      showToast(`Wholesale RFQ ${rfqId} submitted to Panipat cluster coordinator!`, 'success');
    }, 700);
  };

  const handleReset = () => {
    setSubmittedRfq(null);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleReset} title="" maxWidth="md">
      {submittedRfq ? (
        <div className="py-6 text-center space-y-4">
          <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-700 flex items-center justify-center mx-auto shadow-sm">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <div className="space-y-1">
            <span className="font-mono text-xs uppercase tracking-widest text-emerald-800 font-semibold block">
              Wholesale RFQ Registered
            </span>
            <h2 className="font-serif text-2xl text-ink font-normal">
              Direct Weaver Proposal Queued
            </h2>
            <p className="font-mono text-xs text-accent font-semibold">
              Reference: #{submittedRfq}
            </p>
          </div>
          <p className="text-xs text-muted max-w-sm mx-auto leading-relaxed">
            Our <strong>{defaultCity} Handloom Cluster Coordinator</strong> has notified the master weavers. You will receive customized tiered pricing and fabric swatch courier tracking within 24 hours.
          </p>
          <div className="pt-3">
            <Button variant="primary" onClick={handleReset} className="w-full sm:w-auto">
              Return to Catalog
            </Button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5 text-left">
          {/* Header */}
          <div className="border-b border-hairline pb-3">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[10px] font-mono uppercase tracking-widest text-accent font-semibold flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5" />
                <span>B2B &amp; Institutional Procurement</span>
              </span>
              <OriginSeal city={defaultCity} size="sm" isLaunchCity={defaultCity.toLowerCase() === 'panipat'} />
            </div>
            <h2 className="font-serif text-2xl text-ink font-normal">
              Request Loom-Direct Wholesale Quote
            </h2>
            <p className="text-xs text-muted mt-0.5">
              Source volume orders directly from master workshops with custom dimensions, weaving, or packaging.
            </p>
          </div>

          {/* Form fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-semibold text-ink uppercase tracking-wider mb-1">
                Company / Hotel / Event Name *
              </label>
              <Input
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="e.g. Neemrana Heritage Homestay"
                required
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-ink uppercase tracking-wider mb-1">
                Buyer Category
              </label>
              <select
                value={buyerType}
                onChange={(e) => setBuyerType(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-surface border border-hairline rounded focus:outline-none focus:border-accent text-ink"
              >
                <option value="hotel">Boutique Hotel / Resort</option>
                <option value="corporate">Corporate Gifting &amp; Events</option>
                <option value="wedding">Wedding / Celebrations</option>
                <option value="retail">Boutique Retailer / Export</option>
                <option value="interior">Interior Designer / Architect</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-semibold text-ink uppercase tracking-wider mb-1">
                Craft / Product Specification
              </label>
              <Input
                value={productType}
                onChange={(e) => setProductType(e.target.value)}
                placeholder="e.g. 400 TC White Jacquard Bedsheets"
                required
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-ink uppercase tracking-wider mb-1">
                Estimated Quantity (Pieces)
              </label>
              <select
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-surface border border-hairline rounded focus:outline-none focus:border-accent text-ink font-mono"
              >
                <option value="15">15–49 pcs (15% Loom Discount)</option>
                <option value="50">50–199 pcs (25% Loom Discount)</option>
                <option value="200">200–499 pcs (35% Loom Discount)</option>
                <option value="500">500+ pcs (Custom Mill Run &amp; Branding)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-ink uppercase tracking-wider mb-1">
                Contact Person *
              </label>
              <Input
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                placeholder="Name"
                required
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-ink uppercase tracking-wider mb-1">
                Mobile / WhatsApp *
              </label>
              <Input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="98XXXXXXXX"
                required
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-ink uppercase tracking-wider mb-1">
                Work Email
              </label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="procure@hotel.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-ink uppercase tracking-wider mb-1">
              Custom Requirements (Custom Dimensions, Logo Tag, Fabric Swatches)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={2}
              placeholder="e.g. Please courier fabric swatches for 400 TC combed cotton and waffle bath sheets. Target delivery in 3 weeks."
              className="w-full px-3 py-2 text-xs bg-surface border border-hairline rounded focus:outline-none focus:border-accent text-ink"
            />
          </div>

          {/* Value callout */}
          <div className="p-3 bg-background rounded border border-hairline flex items-center justify-between text-xs">
            <span className="flex items-center gap-1.5 text-muted">
              <Truck className="w-3.5 h-3.5 text-accent" />
              <span>Direct SpeedPost freight from Panipat postal hub</span>
            </span>
            <span className="font-semibold text-emerald-800">
              93% Settled to Master Weaver
            </span>
          </div>

          <div className="pt-2 flex items-center justify-end gap-3 border-t border-hairline">
            <Button variant="subtle" type="button" onClick={onClose} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button variant="primary" type="submit" isLoading={isSubmitting}>
              Submit Wholesale RFQ
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
};
