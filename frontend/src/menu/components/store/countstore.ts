
import { create } from "zustand"
import isEqual from "lodash/isEqual";

type countActions = {
    counter: number;
    increment: () => void;
    decrement: () => void;
};

type orderitem = {
    item: object;
}
export const useCount = create<countActions>((set) => ({
    counter: 1,
    increment: () => set((state) => ({ counter: Math.min(state.counter + 1, 10) })),
    decrement: () => set((state) => ({ counter: Math.max(state.counter - 1, 1) })),
}));

type OrederActions = {
    total: number;
    items: orderitem[];
    addItem: (item: orderitem) => void;
    print: (state) => void;
}

export const useOrderItem = create<OrederActions>((set) => ({
    items: [],
    total: 0,
    addItem: (item) =>
        set((state) => ({
            items: [...state.items, item]
        })),
    print: (items) => items.forEach((p) => console.log(p)),
}));

export default useCount;