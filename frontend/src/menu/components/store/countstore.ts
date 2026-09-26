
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
    total: number;
    items: orderitem[];
    claculateTotal: () => void;
    addItem: (item: orderitem) => void;
    print: () => void;
}

export const useOrderItem = create<OrederActions>((set) =>({
    items: [],
    total: 0,
    claculateTotal: (itemprice) => ((state) => (state.total + itemprice))
    print : () => ((state) => console.log(state.items)),
    addItem: (item) => 
        set((state) =>  ({
            items: [...state.items, item]
        })),
}));

export default useCount;