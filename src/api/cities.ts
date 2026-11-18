import { CITIES } from '@/data/cities';
import { City } from '@/types/domain';
import { simulateNetworkDelay } from './client';

export async function getCities(): Promise<City[]> {
  return simulateNetworkDelay(CITIES, 100);
}

export async function getCityById(cityId: string): Promise<City | null> {
  const city =
    CITIES.find(
      (c) => c.id.toLowerCase() === cityId.toLowerCase() || c.name.toLowerCase() === cityId.toLowerCase()
    ) || null;
  return simulateNetworkDelay(city, 120);
}

export async function getLaunchCity(): Promise<City> {
  const city = CITIES.find((c) => c.isLaunchCity) || CITIES[0];
  return simulateNetworkDelay(city, 80);
}
