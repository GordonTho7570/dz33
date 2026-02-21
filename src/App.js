import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useStore = create(
  persist(
    (set) => ({
      count: 0,
      
      increment: () => set((state) => ({
        count: state.count + 5 <= 15 ? state.count + 5 : state.count
      })),

      decrement: () => set((state) => ({
        count: state.count - 5 >= 0 ? state.count - 5 : state.count
      })),
    }),
    {
      name: 'counter-storage', 
    }
  )
);