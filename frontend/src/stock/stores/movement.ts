import { create } from "zustand";

import type { MovementType } from "@/stock/types/movement";

type MovementStore = {
  search: string;
  movementType: MovementType | null;
  page: number;
  pageSize: number;
  setSearch: (search: string) => void;
  setMovementType: (movementType: MovementType | null) => void;
  setPage: (page: number) => void;
  setPageSize: (size: number) => void;
  resetFilters: () => void;
};

export const useMovementStore = create<MovementStore>((set) => ({
  search: "",
  movementType: null,
  page: 0,
  pageSize: 10,
  setSearch: (search) =>
    set((state) =>
      state.search === search ? state : { search, page: 0 },
    ),
  setMovementType: (movementType) =>
    set((state) =>
      state.movementType === movementType ? state : { movementType, page: 0 },
    ),
  setPage: (page) => set({ page: Math.max(0, page) }),
  setPageSize: (pageSize) =>
    set({ page: 0, pageSize: Math.max(1, pageSize) }),
  resetFilters: () => set({ search: "", movementType: null, page: 0 }),
}));
