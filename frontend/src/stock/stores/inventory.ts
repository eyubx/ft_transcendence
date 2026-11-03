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
  setPageSize: (pageSize: number) => void;
};

export const useInventoryStore = create<InventoryStore>((set) => ({
  search: "",
  status: null,
  page: 0,
  pageSize: 10,

  setSearch: (search) =>
    set({
      search,
      page: 0,
    }),

  setStatus: (status) =>
    set({
      status,
      page: 0,
    }),

  setPage: (page) =>
    set({
      page,
    }),

  setPageSize: (pageSize) =>
    set({
      pageSize,
      page: 0,
    }),
}));