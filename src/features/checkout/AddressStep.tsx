import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ShippingAddress } from '@/types/domain';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import { Zap } from 'lucide-react';

const addressSchema = z.object({
  fullName: z.string().min(3, 'Full name must be at least 3 characters'),
  phone: z.string().regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number'),
  pincode: z.string().regex(/^\d{6}$/, 'Enter a valid 6-digit Indian postal code'),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'State is required'),
  streetAddress: z.string().min(5, 'Detailed street address is required'),
  landmark: z.string().optional(),
});

export type AddressFormData = z.infer<typeof addressSchema>;

export interface AddressStepProps {
  initialValues?: Partial<ShippingAddress>;
  onSubmit: (data: AddressFormData) => void;
}

export const AddressStep: React.FC<AddressStepProps> = ({ initialValues, onSubmit }) => {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<AddressFormData>({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      fullName: initialValues?.fullName || 'Pooja Sharma',
      phone: initialValues?.phone || '9811234567',
      pincode: initialValues?.pincode || '110049',
      city: initialValues?.city || 'New Delhi',
      state: initialValues?.state || 'Delhi',
      streetAddress: initialValues?.streetAddress || 'A-42, South Extension Part II',
      landmark: initialValues?.landmark || 'Near Heritage Park',
    },
  });

  const handleFillDemo = () => {
    setValue('fullName', 'Pooja Sharma');
    setValue('phone', '9811234567');
    setValue('pincode', '110049');
    setValue('city', 'New Delhi');
    setValue('state', 'Delhi');
    setValue('streetAddress', 'A-42, South Extension Part II');
    setValue('landmark', 'Near Heritage Park');
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 text-left">
      <div className="flex items-center justify-between border-b border-hairline pb-4">
        <div>
          <h2 className="font-serif text-2xl text-ink font-normal">1. Delivery Address</h2>
          <p className="text-xs text-muted">
            Direct shipment dispatched from city cluster workshops
          </p>
        </div>
        <button
          type="button"
          onClick={handleFillDemo}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[3px] bg-[#FAF7F0] border border-hairline text-xs font-medium text-ink hover:bg-background transition-colors"
        >
          <Zap className="w-3.5 h-3.5 text-highlight" strokeWidth={1.5} />
          <span>Fill Demo Address</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Full Recipient Name *"
          {...register('fullName')}
          error={errors.fullName?.message}
        />
        <Input
          label="Mobile Number (+91) *"
          placeholder="e.g. 9811234567"
          maxLength={10}
          {...register('phone')}
          error={errors.phone?.message}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="6-Digit Postal Pincode *"
          maxLength={6}
          {...register('pincode')}
          error={errors.pincode?.message}
        />
        <Input label="City / Town *" {...register('city')} error={errors.city?.message} />
      </div>

      <Input
        label="Flat, Building, Street Address *"
        placeholder="House no., Building name, Street"
        {...register('streetAddress')}
        error={errors.streetAddress?.message}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Select
          label="State / Union Territory *"
          {...register('state')}
          error={errors.state?.message}
          options={[
            { label: 'Delhi', value: 'Delhi' },
            { label: 'Haryana', value: 'Haryana' },
            { label: 'Uttar Pradesh', value: 'Uttar Pradesh' },
            { label: 'Maharashtra', value: 'Maharashtra' },
            { label: 'Karnataka', value: 'Karnataka' },
            { label: 'Rajasthan', value: 'Rajasthan' },
            { label: 'Punjab', value: 'Punjab' },
            { label: 'West Bengal', value: 'West Bengal' },
            { label: 'Tamil Nadu', value: 'Tamil Nadu' },
            { label: 'Telangana', value: 'Telangana' },
          ]}
        />
        <Input
          label="Landmark (Optional)"
          placeholder="Nearby landmark or colony gate"
          {...register('landmark')}
        />
      </div>

      <div className="pt-4 border-t border-hairline flex justify-end">
        <Button type="submit" variant="primary" size="lg">
          Continue to Payment Method →
        </Button>
      </div>
    </form>
  );
};
