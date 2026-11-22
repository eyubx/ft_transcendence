import { create } from "zustand";
import type { countActions } from "../types/types";

export const useCountNote = create<countActions>((set) => ({
    counter: 1,
    note: "",
    setNote: (val: string) => set((state) => ({note : state.note = val})), 
    increment: () => set((state) => ({ counter: Math.min(state.counter + 1, 10) })),
    decrement: () => set((state) => ({ counter: Math.max(state.counter - 1, 1) })),
    reset: () => set((state) => ({ counter: state.counter = 1 })),
}));