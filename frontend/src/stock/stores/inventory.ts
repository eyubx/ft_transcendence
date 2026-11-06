import { create } from "zustand";
import type { StockStatus } from "@/stock/types/inventory";

type InventoryStore = {
  search: string;
  status: StockStatus | null;
  page: number;
  pageSize: number;

  setSearch: (search: string) => void;
  setStatus: (status: StockStatus | null) => void;
  setPage: (page: number) => void;
  setPageSize: (size: number) => void;
  resetFilters: () => void;
};

export const useInventoryStore = create<InventoryStore>((set) => ({
  search: "",
  status: null,
  page: 0,
  pageSize: 10,

  setSearch: (search) =>
    set((state) =>
      state.search === search
        ? state
        : { search, page: 0 },
    ),

  setStatus: (status) =>
    set((state) =>
      state.status === status
        ? state
        : { status, page: 0 },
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
}));