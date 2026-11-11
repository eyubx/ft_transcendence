import { create } from "zustand";
type countActions = {
    counter: number;
    increment: () => void;
    decrement: () => void;
    reset: () => void;
};
export const useCount = create<countActions>((set) => ({
    counter: 1,
    increment: () => set((state) => ({ counter: Math.min(state.counter + 1, 10) })),
    decrement: () => set((state) => ({ counter: Math.max(state.counter - 1, 1) })),
    reset: () => set((state) => ({ counter: state.counter = 1 })),
}));