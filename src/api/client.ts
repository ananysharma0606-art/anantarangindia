/**
 * Simulated latency wrapper to mirror real-world asynchronous API network queries
 * while maintaining 100% offline local presentation reliability.
 */
export async function simulateNetworkDelay<T>(data: T, delayMs: number = 180): Promise<T> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(data);
    }, delayMs);
  });
}
