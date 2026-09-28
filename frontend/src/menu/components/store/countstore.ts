
import { create } from "zustand"
import isEqual from "lodash/isEqual";
import type { Item } from "node_modules/@base-ui/react/menu/index.parts.d.mts";

type countActions = {
    counter: number;
    increment: () => void;
    decrement: () => void;
    reset: () => void;
};

type orderitem = {
    item: object;
}
export const useCount = create<countActions>((set) => ({
    counter: 1,
    increment: () => set((state) => ({ counter: Math.min(state.counter + 1, 10) })),
    decrement: () => set((state) => ({ counter: Math.max(state.counter - 1, 1) })),
    reset: () => set((state) => ({counter:  state.counter = 1})),
}));

type OrederActions = {
    total: number;
    items: orderitem[];
    addItem: (item: orderitem) => void;
    remouveItem: (item: orderitem) => void;
    hanleCartAdd: (item: orderitem) => void;
    hanleCartMin: (item: orderitem) => void;
    updateItem: (item: orderitem, num: number) => void;
    print: (state) => void;
}

export const useOrderItem = create<OrederActions>((set) => ({
    items: [],
    total: 0,
    addItem: (item) => (
        console.log('ay zki'),
        set((state) => ({
            total:  state.total + item.price,
            items: [...state.items, item]
        }))),
    updateItem: (item, num) => (console.log('asasf'), set((state) => ({
        items: state.items.map((c) => (

            c.cartId === item.cartId ? { ...c, quantity: (c.quantity + num <= 10  ? c.quantity + num : c.quantity ) } : c))
    }))),
   remouveItem: (item) => set((state) => ({
        items: state.items.filter((item) => item.cartId !== item.cartId
        )
    })),
    hanleCartAdd: (item) => set((state) => ({
        items: state.items.map((c) => (
            c.cartId === item.cartId ? { ...c, quantity: (c.quantity < 10 ? c.quantity + 1 : c.quantity) } : c)
        )
    })),
    hanleCartMin: (item) => set((state) => ({
        items: state.items.map((c) => (
            c.cartId === item.cartId ? { ...c, quantity: (c.quantity > 1 ? c.quantity - 1 : c.quantity) } : c)
        )
    })),
    print: (items) => items.forEach((p) => console.log(p)),
}));

export default useCount;
