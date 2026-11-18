import { PaymentProvider, PaymentInitiateRequest, PaymentTransactionResult } from './types';

/**
 * MockPaymentProvider simulates asynchronous gateway handshakes,
 * allowing Razorpay / Cashfree / Stripe to be dropped in without UI modifications.
 */
export class MockPaymentProvider implements PaymentProvider {
  name = 'Anantrang Simulated Settlement Gateway';

  async processPayment(request: PaymentInitiateRequest): Promise<PaymentTransactionResult> {
    // Simulate real gateway processing latency (1.2 to 1.8 seconds)
    await new Promise((resolve) => setTimeout(resolve, 1400));

    // Simulated successful transaction
    const randomSuffix = Math.floor(100000 + Math.random() * 900000);
    const txId = `TXN-ANTR-${Date.now().toString().slice(-6)}-${randomSuffix}`;

    return {
      success: true,
      transactionId: txId,
      orderId: request.orderId,
      amount: request.amount,
      paymentMethod: request.paymentMethod,
      timestamp: new Date().toISOString(),
      gatewayRef: `GW-MOCK-PANIPAT-${randomSuffix}`,
    };
  }

  async verifyPayment(transactionId: string): Promise<boolean> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return transactionId.startsWith('TXN-ANTR-');
  }
}

export const defaultPaymentProvider = new MockPaymentProvider();
