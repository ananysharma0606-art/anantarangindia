import { Order, OrderStatus } from '@/types/domain';
import { simulateNetworkDelay } from './client';

// Initial dummy order ledger for Shiva Creations (Panipat)
let mockOrders: Order[] = [
  {
    id: 'ANTR-ORD-9842',
    createdAt: '2026-11-17T14:20:00Z',
    items: [
      {
        product: {
          id: 'pan-001',
          name: 'Royal Panipat 400 TC Cotton Jacquard Damask Bedsheet Set',
          slug: 'royal-panipat-400-tc-cotton-jacquard-bedsheet-set',
          makerId: 'shiva_creations',
          cityId: 'panipat',
          cityName: 'Panipat',
          category: 'bedsheets',
          price: 1299,
          mrp: 2499,
          rating: 4.9,
          reviewsCount: 142,
          isFeatured: true,
          isNewArrival: false,
          images: [
            'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=600&q=80',
          ],
          description: 'Woven on Panipat rapier machines.',
          craftLineage: 'Panipat Old Tehsil',
          specifications: { Material: '100% Combed Cotton' },
          variants: [],
          colors: ['Indigo Royal'],
          reviews: [],
        },
        quantity: 1,
        priceAtPurchase: 1299,
      },
    ],
    shippingAddress: {
      fullName: 'Pooja Sharma',
      phone: '9811234567',
      pincode: '110049',
      city: 'New Delhi',
      state: 'Delhi',
      streetAddress: 'A-42, South Extension Part II',
    },
    paymentMethod: 'upi',
    grossAmount: 1299,
    discount: 0,
    shippingFee: 0,
    commissionAmount: 90.93,
    makerPayout: 1208.07,
    buyerTotal: 1299,
    status: 'Processing in Workshop',
  },
  {
    id: 'ANTR-ORD-9839',
    createdAt: '2026-11-16T10:15:00Z',
    items: [],
    shippingAddress: {
      fullName: 'Kiran Patel',
      phone: '9822334455',
      pincode: '380015',
      city: 'Ahmedabad',
      state: 'Gujarat',
      streetAddress: 'B-102, Bodakdev',
    },
    paymentMethod: 'card',
    grossAmount: 1850,
    discount: 0,
    shippingFee: 0,
    commissionAmount: 129.5,
    makerPayout: 1720.5,
    buyerTotal: 1850,
    status: 'Shipped via SpeedPost',
    trackingNumber: 'IN-SPD-PAN-88912',
  },
  {
    id: 'ANTR-ORD-9828',
    createdAt: '2026-11-15T09:30:00Z',
    items: [],
    shippingAddress: {
      fullName: 'Deepak Sen',
      phone: '9845012345',
      pincode: '560001',
      city: 'Bengaluru',
      state: 'Karnataka',
      streetAddress: '45, MG Road',
    },
    paymentMethod: 'upi',
    grossAmount: 2499,
    discount: 0,
    shippingFee: 0,
    commissionAmount: 174.93,
    makerPayout: 2324.07,
    buyerTotal: 2499,
    status: 'Delivered',
  },
];

export async function getMakerOrders(): Promise<Order[]> {
  return simulateNetworkDelay(mockOrders, 150);
}

export async function updateOrderStatus(orderId: string, status: OrderStatus): Promise<Order | null> {
  const order = mockOrders.find((o) => o.id === orderId);
  if (order) {
    order.status = status;
    if (status === 'Shipped via SpeedPost' && !order.trackingNumber) {
      order.trackingNumber = `IN-SPD-PAN-${Math.floor(10000 + Math.random() * 90000)}`;
    }
  }
  return simulateNetworkDelay(order || null, 100);
}

export async function createOrder(order: Order): Promise<Order> {
  mockOrders.unshift(order);
  return simulateNetworkDelay(order, 200);
}
