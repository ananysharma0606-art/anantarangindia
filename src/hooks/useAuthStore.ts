import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { MAKERS } from '@/data/makers';
import { Maker } from '@/types/domain';

export interface UserPersona {
  id: string;
  name: string;
  role: 'buyer' | 'maker';
  city: string;
  email: string;
  brandName?: string;
  makerId?: string;
}

interface AuthState {
  currentUser: UserPersona;
  currentMaker: Maker | null;
  isAuthModalOpen: boolean;
  loginAsBuyer: () => void;
  loginAsMaker: (makerId?: string) => void;
  logout: () => void;
  setAuthModalOpen: (open: boolean) => void;
}

const defaultBuyer: UserPersona = {
  id: 'user-buyer-pooja',
  name: 'Pooja Sharma',
  role: 'buyer',
  city: 'New Delhi',
  email: 'pooja.sharma@example.com',
};

const defaultMakerObj = MAKERS.find((m) => m.id === 'shiva_creations') || MAKERS[0];

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      currentUser: defaultBuyer,
      currentMaker: null,
      isAuthModalOpen: false,

      loginAsBuyer: () => {
        set({
          currentUser: defaultBuyer,
          currentMaker: null,
          isAuthModalOpen: false,
        });
      },

      loginAsMaker: (makerId = 'shiva_creations') => {
        const maker = MAKERS.find((m) => m.id === makerId) || defaultMakerObj;
        set({
          currentUser: {
            id: `user-maker-${maker.id}`,
            name: maker.founderName,
            role: 'maker',
            brandName: maker.brandName,
            makerId: maker.id,
            city: maker.cityName,
            email: `${maker.id}@anantrang-artisan.in`,
          },
          currentMaker: maker,
          isAuthModalOpen: false,
        });
      },

      logout: () => {
        set({
          currentUser: defaultBuyer,
          currentMaker: null,
          isAuthModalOpen: false,
        });
      },

      setAuthModalOpen: (open) => {
        set({ isAuthModalOpen: open });
      },
    }),
    {
      name: 'anantrang-auth-storage',
    }
  )
);
