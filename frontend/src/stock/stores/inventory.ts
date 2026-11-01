import { create } from "zustand";

type InventoryStore = {
  isAddProductOpen: boolean;
  isCategoriesOpen: boolean;
  isSuppliersOpen: boolean;

  openAddProduct: () => void;
  closeAddProduct: () => void;

  openCategories: () => void;
  closeCategories: () => void;

  openSuppliers: () => void;
  closeSuppliers: () => void;
};

export const useInventoryStore = create<InventoryStore>((set) => ({
  isAddProductOpen: false,
  isCategoriesOpen: false,
  isSuppliersOpen: false,

  openAddProduct: () => set({ isAddProductOpen: true }),
  closeAddProduct: () => set({ isAddProductOpen: false }),

  openCategories: () => set({ isCategoriesOpen: true }),
  closeCategories: () => set({ isCategoriesOpen: false }),

  openSuppliers: () => set({ isSuppliersOpen: true }),
  closeSuppliers: () => set({ isSuppliersOpen: false }),
}));