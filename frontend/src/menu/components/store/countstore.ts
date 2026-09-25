import type { SetURLSearchParams } from "react-router";
import { create } from "zustand"
 
type countActions = {
    counter: number;
    increment: ()=> void;
    decrement: () => void;
};

type orderitem = {
    item: object;
}
export const useCount = create<countActions>((set) => ({
    counter: 1,
    increment: () => set((state) => ({ counter: Math.min(state.counter + 1, 10) })),
    decrement: () => set((state) =>({ counter: Math.max(state.counter - 1, 1) })),
}));

type OrederActions = {
    items: orderitem[];
    addItem: (item: orderitem) => void;
    print: () => void;
}

export const useOrderItem = create<OrederActions>((set) =>({
    items: [],
    print : () => ((state) => console.log(state.items)),
    addItem: (item) => 
        set((state) =>  ({
            items: [...state.items, item]
        })),
}));

export default useCount;