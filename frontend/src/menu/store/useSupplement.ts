import { create } from "zustand";
import type { SupplementProduct } from "../types/types";

type SupplementsState = {
  suppPrice: 0;
  supplements: SupplementProduct[];
  toggleId: (option: SupplementProduct) => void;
};

export const useSupplement = create<SupplementsState>((set) => ({
  supplements: [],
  suppPrice: 0,
  toggleId: (option) =>
    set((state) => ({
      supplements: state.supplements.some(
        (item) => item.id === option.id
      )
        ? state.supplements.filter((item) => item.id !== option.id)
        : ([...state.supplements, option]),
    })),
}));