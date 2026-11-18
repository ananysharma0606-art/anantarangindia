import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem } from '@/types/domain';
import { calculateCommissionBreakdown } from '@/lib/commission';
import { PRODUCTS } from '@/data/products';

interface CartState {
  items: CartItem[];
  appliedCoupon: string | null;
  isCartDrawerOpen: boolean;
  
  // Actions
  addItem: (
    productId: string,
    variantId?: string,
    color?: string,
    quantity?: number,
    orderType?: 'regular' | 'wholesale',
    customUnitPrice?: number
  ) => void;
  updateQuantity: (productId: string, quantity: number, variantId?: string) => void;
  removeItem: (productId: string, variantId?: string) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  setCartDrawerOpen: (open: boolean) => void;
  
  // Computed helpers
  getTotalItemsCount: () => number;
  getFinancialBreakdown: () => ReturnType<typeof calculateCommissionBreakdown>;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [
        {
          productId: 'pan-001',
          variantId: 'v-pan-001-king',
          color: 'Indigo Royal',
          quantity: 1,
          addedAt: Date.now(),
        },
      ],
      appliedCoupon: null,
      isCartDrawerOpen: false,

      addItem: (productId, variantId, color, quantity = 1, orderType = 'regular', customUnitPrice) => {
        set((state) => {
          const effectiveOrderType = orderType || (quantity >= 15 ? 'wholesale' : 'regular');
          const existingIndex = state.items.findIndex(
            (i) =>
              i.productId === productId &&
              i.variantId === variantId &&
              i.color === color &&
              (i.orderType || 'regular') === effectiveOrderType
          );
          if (existingIndex > -1) {
            const next = [...state.items];
            next[existingIndex].quantity += quantity;
            if (customUnitPrice) {
              next[existingIndex].customUnitPrice = customUnitPrice;
            }
            return { items: next, isCartDrawerOpen: true };
          }
          return {
            items: [
              ...state.items,
              {
                productId,
                variantId,
                color,
                quantity,
                addedAt: Date.now(),
                orderType: effectiveOrderType,
                customUnitPrice,
              },
            ],
            isCartDrawerOpen: true,
          };
        });
      },

      updateQuantity: (productId, quantity, variantId) => {
        set((state) => {
          if (quantity <= 0) {
            return {
              items: state.items.filter(
                (i) => !(i.productId === productId && i.variantId === variantId)
              ),
            };
          }
          return {
            items: state.items.map((i) =>
              i.productId === productId && i.variantId === variantId ? { ...i, quantity } : i
            ),
          };
        });
      },

      removeItem: (productId, variantId) => {
        set((state) => ({
          items: state.items.filter(
            (i) => !(i.productId === productId && i.variantId === variantId)
          ),
        }));
      },

      clearCart: () => {
        set({ items: [], appliedCoupon: null });
      },

      applyCoupon: (code: string) => {
        const clean = code.trim().toUpperCase();
        if (clean === 'WEAVER10' || clean === 'PANIPAT') {
          set({ appliedCoupon: clean });
          return true;
        }
        return false;
      },

      removeCoupon: () => {
        set({ appliedCoupon: null });
      },

      setCartDrawerOpen: (open) => {
        set({ isCartDrawerOpen: open });
      },

      getTotalItemsCount: () => {
        return get().items.reduce((acc, curr) => acc + curr.quantity, 0);
      },

      getFinancialBreakdown: () => {
        const { items, appliedCoupon } = get();
        const subtotal = items.reduce((sum, item) => {
          if (item.customUnitPrice) {
            return sum + item.customUnitPrice * item.quantity;
          }
          const prod = PRODUCTS.find((p) => p.id === item.productId);
          if (!prod) return sum;
          const variant = prod.variants.find((v) => v.id === item.variantId);
          let price = variant ? variant.price : prod.price;

          // Apply tiered wholesale pricing if item is designated as wholesale or bulk quantity
          if (item.orderType === 'wholesale' || item.quantity >= 15) {
            let discountRate = 0.2;
            if (item.quantity >= 200) discountRate = 0.38;
            else if (item.quantity >= 50) discountRate = 0.3;
            price = Math.round(price * (1 - discountRate));
          }

          return sum + price * item.quantity;
        }, 0);

        let discount = 0;
        if (appliedCoupon === 'WEAVER10') {
          discount = Math.round(subtotal * 0.1);
        } else if (appliedCoupon === 'PANIPAT') {
          discount = 150;
        }

        return calculateCommissionBreakdown(subtotal, discount, 0.07);
      },
    }),
    {
      name: 'anantrang-cart-storage',
      partialize: (state) => ({ items: state.items, appliedCoupon: state.appliedCoupon }),
    }
  )
);
