import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface WishlistState {
  productIds: string[];
  toggleWishlist: (productId: string) => boolean; // returns true if added, false if removed
  isInWishlist: (productId: string) => boolean;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      productIds: ['pan-001', 'jai-003', 'mor-001'],
      toggleWishlist: (productId: string) => {
        const { productIds } = get();
        const exists = productIds.includes(productId);
        if (exists) {
          set({ productIds: productIds.filter((id) => id !== productId) });
          return false;
        } else {
          set({ productIds: [...productIds, productId] });
          return true;
        }
      },
      isInWishlist: (productId: string) => {
        return get().productIds.includes(productId);
      },
    }),
    {
      name: 'anantrang-wishlist-storage',
    }
  )
);
