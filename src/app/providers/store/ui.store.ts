// src/app/providers/store/ui.store.ts
import { create } from 'zustand';

type UIState = {
  productAddModalIsOpen: boolean;

  toggleProductAddModal: () => void;
};

export const useUIStore = create<UIState>((set) => ({
  productAddModalIsOpen: false,

  toggleProductAddModal: () =>
    set((state) => ({
      productAddModalIsOpen: !state.productAddModalIsOpen,
    })),
}));
