import { MAKERS } from '@/data/makers';
import { PRODUCTS } from '@/data/products';
import { Maker, Product } from '@/types/domain';
import { simulateNetworkDelay } from './client';

export async function getMakers(): Promise<Maker[]> {
  return simulateNetworkDelay(MAKERS, 120);
}

export async function getMakerById(makerId: string): Promise<Maker | null> {
  const maker = MAKERS.find((m) => m.id === makerId) || null;
  return simulateNetworkDelay(maker, 100);
}

export async function getMakerProducts(makerId: string): Promise<Product[]> {
  const products = PRODUCTS.filter((p) => p.makerId === makerId);
  return simulateNetworkDelay(products, 120);
}
