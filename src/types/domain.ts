export type CategoryId =
  | 'bedsheets'
  | 'towels'
  | 'curtains'
  | 'sofa_covers'
  | 'blankets'
  | 'brassware'
  | 'glassware'
  | 'sarees'
  | 'woollens'
  | 'leather'
  | 'wooden_decor'
  | 'jewellery';

export interface Category {
  id: CategoryId;
  name: string;
  hindiName: string;
  specialityCity: string;
  description: string;
  itemCount: number;
}

export interface City {
  id: string;
  name: string;
  hindiName: string;
  state: string;
  speciality: string;
  sealLabel: string;
  sealSub: string;
  heroHeadline: string;
  narrative: string;
  accentTint: string; // Subtle header tint hex
  isLaunchCity: boolean;
  heroImage: string;
  stats: {
    weaversOrArtisans: string;
    annualProduction: string;
    specialityCraft: string;
  };
  rolloutPhase?: string;
  rolloutBadge?: string;
}

export interface Maker {
  id: string;
  brandName: string;
  founderName: string;
  cityId: string;
  cityName: string;
  yearEstablished: number;
  craftSpeciality: string;
  avatarUrl: string;
  workshopAddress: string;
  certification: string;
  bio: string;
  rating: number;
  totalOrdersFulfilled: number;
  bankAccountMasked: string;
  quote?: string;
}

export interface Variant {
  id: string;
  label: string; // e.g., "King (108x108 in)" or "Double AC Comforter"
  price: number;
  mrp: number;
  inStock: boolean;
  sku: string;
}

export interface ProductReview {
  id: string;
  authorName: string;
  city: string;
  rating: number;
  comment: string;
  date: string;
  verifiedPurchase: boolean;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  makerId: string;
  cityId: string;
  cityName: string;
  category: CategoryId;
  price: number;
  mrp: number;
  rating: number;
  reviewsCount: number;
  isFeatured: boolean;
  isNewArrival: boolean;
  images: string[];
  description: string;
  craftLineage: string;
  specifications: Record<string, string>;
  variants: Variant[];
  colors: string[];
  reviews: ProductReview[];
}

export interface CartItem {
  productId: string;
  variantId?: string;
  color?: string;
  quantity: number;
  addedAt: number;
  orderType?: 'regular' | 'wholesale';
  customUnitPrice?: number;
}

export interface ShippingAddress {
  fullName: string;
  phone: string;
  pincode: string;
  city: string;
  state: string;
  streetAddress: string;
  landmark?: string;
}

export type OrderStatus = 'Processing in Workshop' | 'Quality Passed' | 'Shipped via SpeedPost' | 'Delivered';

export interface OrderItem {
  product: Product;
  variant?: Variant;
  color?: string;
  quantity: number;
  priceAtPurchase: number;
}

export interface Order {
  id: string;
  createdAt: string;
  items: OrderItem[];
  shippingAddress: ShippingAddress;
  paymentMethod: 'upi' | 'card' | 'netbanking' | 'cod';
  grossAmount: number;
  discount: number;
  shippingFee: number;
  commissionAmount: number;
  makerPayout: number;
  buyerTotal: number;
  status: OrderStatus;
  trackingNumber?: string;
}

export interface ProductFilterParams {
  city?: string;
  category?: CategoryId;
  makerId?: string;
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  search?: string;
  sortBy?: 'featured' | 'price_asc' | 'price_desc' | 'rating' | 'newest';
}
