export type PaymentMethodType = 'upi' | 'card' | 'netbanking' | 'cod';

export interface PaymentInitiateRequest {
  orderId: string;
  amount: number;
  currency: 'INR';
  paymentMethod: PaymentMethodType;
  upiId?: string;
  cardLast4?: string;
  bankCode?: string;
  customerDetails: {
    name: string;
    phone: string;
    email?: string;
  };
}

export interface PaymentTransactionResult {
  success: boolean;
  transactionId: string;
  orderId: string;
  amount: number;
  paymentMethod: PaymentMethodType;
  timestamp: string;
  gatewayRef: string;
  errorMessage?: string;
}

export interface PaymentProvider {
  name: string;
  processPayment(request: PaymentInitiateRequest): Promise<PaymentTransactionResult>;
  verifyPayment(transactionId: string): Promise<boolean>;
}
