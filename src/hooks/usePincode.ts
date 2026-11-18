import { useState } from 'react';

export interface PincodeCheckResult {
  pincode: string;
  isServiceable: boolean;
  estimatedDays: string;
  courierPartner: string;
  originHub: string;
  cashOnDeliveryAvailable: boolean;
}

export function usePincode(clusterCity: string = 'Panipat') {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PincodeCheckResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const checkPincode = async (pincode: string): Promise<PincodeCheckResult | null> => {
    const cleanPin = pincode.trim();
    if (!/^\d{6}$/.test(cleanPin)) {
      setError('Please enter a valid 6-digit Indian pincode (e.g. 110001)');
      setResult(null);
      return null;
    }

    setLoading(true);
    setError(null);

    // Simulate 300ms verification against Indian Postal Directory
    await new Promise((resolve) => setTimeout(resolve, 320));

    const metroPrefixes = ['11', '12', '20', '40', '56', '60', '70', '50'];
    const isMetro = metroPrefixes.some((prefix) => cleanPin.startsWith(prefix));

    const checkRes: PincodeCheckResult = {
      pincode: cleanPin,
      isServiceable: true,
      estimatedDays: isMetro ? '2–3 business days' : '3–5 business days',
      courierPartner: isMetro ? 'Bluedart Express Handloom Air' : 'IndiaPost SpeedPost Direct',
      originHub: `${clusterCity} Artisan Logistics Hub`,
      cashOnDeliveryAvailable: true,
    };

    setResult(checkRes);
    setLoading(false);
    return checkRes;
  };

  const clear = () => {
    setResult(null);
    setError(null);
  };

  return { checkPincode, loading, result, error, clear };
}
