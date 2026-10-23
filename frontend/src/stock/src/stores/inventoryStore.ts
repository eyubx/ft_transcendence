import { create } from "zustand";
import {
  functionalUpdate,
  type SortingState,
  type Updater,
} from "@tanstack/react-table";

export const PAGE_SIZE = 10;

type InventoryStore = {
  search: string;
  page: number;
  sorting: SortingState;
  setSearch: (search: string) => void;
  setPage: (page: number) => void;
  setSorting: (updater: Updater<SortingState>) => void;
};

export const useInventoryStore = create<InventoryStore>((set) => ({
  search: "",
  page: 0,
  sorting: [],

  setSearch: (search) => set({ search, page: 0 }),
  setPage: (page) => set({ page: Math.max(0, page) }),
  setSorting: (updater) =>
    set((s) => ({ sorting: functionalUpdate(updater, s.sorting), page: 0 })),
}));
