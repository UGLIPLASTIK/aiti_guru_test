import { create } from 'zustand';
import type { Product } from '../types';

type SortOrder = 'asc' | 'desc' | null;

export type ProductTableState = {
  sortBy: keyof Product | null;
  order: SortOrder;
  limit: number;

  setSort: (field: keyof Product) => void;
};

export const useProductTableStore = create<ProductTableState>((set, get) => ({
  sortBy: null,
  order: 'asc',
  limit: 120,

  setSort: (field) => {
    const { sortBy, order } = get();

    if (sortBy !== field) {
      return set({ sortBy: field, order: 'asc' });
    }

    if (order === 'asc') {
      return set({ order: 'desc' });
    }

    if (order === 'desc') {
      return set({ sortBy: null, order: 'asc' });
    }

    set({ order: 'asc' });
  },
}));
