import { PRODUCTS } from '@/data/products';
import { Product, ProductFilterParams } from '@/types/domain';
import { simulateNetworkDelay } from './client';

export async function getProducts(params?: ProductFilterParams): Promise<Product[]> {
  let list = [...PRODUCTS];

  if (!params) {
    return simulateNetworkDelay(list);
  }

  // Filter by City
  if (params.city && params.city !== 'all') {
    const qCity = params.city.toLowerCase();
    list = list.filter(
      (p) => p.cityId.toLowerCase() === qCity || p.cityName.toLowerCase() === qCity
    );
  }

  // Filter by Category
  if (params.category && params.category !== ('all' as any)) {
    list = list.filter((p) => p.category === params.category);
  }

  // Filter by Maker
  if (params.makerId) {
    list = list.filter((p) => p.makerId === params.makerId);
  }

  // Filter by Max Price
  if (params.maxPrice !== undefined) {
    list = list.filter((p) => p.price <= params.maxPrice!);
  }

  // Filter by Min Rating
  if (params.minRating !== undefined) {
    list = list.filter((p) => p.rating >= params.minRating!);
  }

  // Filter by Search Query
  if (params.search && params.search.trim()) {
    const q = params.search.toLowerCase().trim();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.cityName.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.craftLineage.toLowerCase().includes(q)
    );
  }

  // Sorting
  if (params.sortBy === 'price_asc') {
    list.sort((a, b) => a.price - b.price);
  } else if (params.sortBy === 'price_desc') {
    list.sort((a, b) => b.price - a.price);
  } else if (params.sortBy === 'rating') {
    list.sort((a, b) => b.rating - a.rating);
  } else if (params.sortBy === 'newest') {
    list.sort((a, b) => (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0));
  } else {
    // Default: Featured
    list.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
  }

  return simulateNetworkDelay(list, 150);
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const prod = PRODUCTS.find((p) => p.slug === slug || p.id === slug) || null;
  return simulateNetworkDelay(prod, 120);
}

export async function getProductById(id: string): Promise<Product | null> {
  const prod = PRODUCTS.find((p) => p.id === id) || null;
  return simulateNetworkDelay(prod, 100);
}

export async function getFeaturedProducts(limit = 8): Promise<Product[]> {
  const list = PRODUCTS.filter((p) => p.isFeatured).slice(0, limit);
  return simulateNetworkDelay(list, 150);
}

export async function getMoreFromCity(cityId: string, currentProductId: string, limit = 4): Promise<Product[]> {
  const list = PRODUCTS.filter(
    (p) => p.cityId.toLowerCase() === cityId.toLowerCase() && p.id !== currentProductId
  ).slice(0, limit);
  return simulateNetworkDelay(list, 100);
}

export async function createProduct(productData: Omit<Product, 'id' | 'slug' | 'rating' | 'reviewsCount'>): Promise<Product> {
  const id = `prod-${Date.now().toString(36)}`;
  const slug = productData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  const newProduct: Product = {
    ...productData,
    id,
    slug,
    rating: 5.0,
    reviewsCount: 0,
  };
  PRODUCTS.unshift(newProduct);
  return simulateNetworkDelay(newProduct, 200);
}
