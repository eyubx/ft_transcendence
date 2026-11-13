import { create } from "zustand";

import type { Ingredient, StockStatus } from "@/stock/types/inventory";

type InventoryStore = {
  search: string;
  status: StockStatus | null;
  page: number;
  pageSize: number;

  isAddIngredientOpen: boolean;
  isCategoriesOpen: boolean;
  isSuppliersOpen: boolean;
  isEditIngredientOpen: boolean;
  isArchiveIngredientOpen: boolean;

  selectedIngredient: Ingredient | null;

  setSearch: (search: string) => void;
  setStatus: (status: StockStatus | null) => void;
  setPage: (page: number) => void;
  setPageSize: (size: number) => void;
  resetFilters: () => void;

  setAddIngredientOpen: (open: boolean) => void;

  setCategoriesOpen: (open: boolean) => void;

  setSuppliersOpen: (open: boolean) => void;

  openEditIngredient: (ingredient: Ingredient) => void;
  closeEditIngredient: () => void;

  openArchiveIngredient: (ingredient: Ingredient) => void;
  closeArchiveIngredient: () => void;
};

export const useInventoryStore = create<InventoryStore>((set) => ({
  search: "",
  status: null,
  page: 0,
  pageSize: 10,

  isAddIngredientOpen: false,
  isCategoriesOpen: false,
  isSuppliersOpen: false,
  isEditIngredientOpen: false,
  isArchiveIngredientOpen: false,

  selectedIngredient: null,

  setSearch: (search) =>
    set((state) =>
      state.search === search ? state : { search, page: 0 },
    ),

  setStatus: (status) =>
    set((state) =>
      state.status === status ? state : { status, page: 0 },
    ),

  setPage: (page) => set({ page: Math.max(0, page) }),
  setPageSize: (pageSize) =>
    set({ page: 0, pageSize: Math.max(1, pageSize) }),
  resetFilters: () => set({ search: "", status: null, page: 0 }),
  setAddIngredientOpen: (open) => set({ isAddIngredientOpen: open }),
  setCategoriesOpen: (open) => set({ isCategoriesOpen: open }),
  setSuppliersOpen: (open) => set({ isSuppliersOpen: open }),

  openEditIngredient: (ingredient) =>
    set({
      selectedIngredient: ingredient,
      isEditIngredientOpen: true,
    }),

  closeEditIngredient: () =>
    set({
      selectedIngredient: null,
      isEditIngredientOpen: false,
    }),

  openArchiveIngredient: (ingredient) =>
    set({
      selectedIngredient: ingredient,
      isArchiveIngredientOpen: true,
    }),

  closeArchiveIngredient: () =>
    set({
      selectedIngredient: null,
      isArchiveIngredientOpen: false,
    }),
}));
