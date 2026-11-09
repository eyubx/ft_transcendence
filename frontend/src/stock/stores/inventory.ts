import { create } from "zustand";

import type { Ingredient, StockStatus } from "@/stock/types/inventory";

type InventoryStore = {
  // Filters and pagination
  search: string;
  status: StockStatus | null;
  page: number;
  pageSize: number;

  // Dialog states
  isAddIngredientOpen: boolean;
  isCategoriesOpen: boolean;
  isSuppliersOpen: boolean;
  isEditIngredientOpen: boolean;
  isArchiveIngredientOpen: boolean;

  // Selected ingredient
  selectedIngredient: Ingredient | null;

  // Filter actions
  setSearch: (search: string) => void;
  setStatus: (status: StockStatus | null) => void;
  setPage: (page: number) => void;
  setPageSize: (size: number) => void;
  resetFilters: () => void;

  // Add ingredient dialog
  setAddIngredientOpen: (open: boolean) => void;

  // Categories dialog
  setCategoriesOpen: (open: boolean) => void;

  // Suppliers dialog
  setSuppliersOpen: (open: boolean) => void;

  // Edit ingredient dialog
  openEditIngredient: (ingredient: Ingredient) => void;
  closeEditIngredient: () => void;

  // Archive ingredient dialog
  openArchiveIngredient: (ingredient: Ingredient) => void;
  closeArchiveIngredient: () => void;
};

export const useInventoryStore = create<InventoryStore>((set) => ({
  // Filters and pagination
  search: "",
  status: null,
  page: 0,
  pageSize: 10,

  // Dialog states
  isAddIngredientOpen: false,
  isCategoriesOpen: false,
  isSuppliersOpen: false,
  isEditIngredientOpen: false,
  isArchiveIngredientOpen: false,

  // Selected ingredient
  selectedIngredient: null,

  // Filter actions
  setSearch: (search) =>
    set((state) =>
      state.search === search ? state : { search, page: 0 },
    ),

  setStatus: (status) =>
    set((state) =>
      state.status === status ? state : { status, page: 0 },
    ),

  setPage: (page) =>
    set({ page: Math.max(0, page) }),

  setPageSize: (pageSize) =>
    set({
      page: 0,
      pageSize: Math.max(1, pageSize),
    }),

  resetFilters: () =>
    set({
      search: "",
      status: null,
      page: 0,
    }),

  // Add ingredient dialog
  setAddIngredientOpen: (open) =>
    set({ isAddIngredientOpen: open }),

  // Categories dialog
  setCategoriesOpen: (open) =>
    set({ isCategoriesOpen: open }),

  // Suppliers dialog
  setSuppliersOpen: (open) =>
    set({ isSuppliersOpen: open }),

  // Edit ingredient dialog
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

  // Archive ingredient dialog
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