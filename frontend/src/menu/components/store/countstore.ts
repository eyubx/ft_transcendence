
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
    cartId: number,
}
export const useCount = create<countActions>((set) => ({
    counter: 1,
    increment: () => set((state) => ({ counter: Math.min(state.counter + 1, 10) })),
    decrement: () => set((state) => ({ counter: Math.max(state.counter - 1, 1) })),
    reset: () => set((state) => ({ counter: state.counter = 1 })),
}));

type OrederActions = {
    total: number;
    items: orderitem[];
    addItem: (item: orderitem) => void;
    remouveItem: (wanted: orderitem) => void;
    hanleCartAdd: (item: orderitem) => void;
    hanleCartMin: (item: orderitem) => void;
    updateItem: (item: orderitem, num: number) => void;
    print: (state) => void;
}

export const useOrderItem = create<OrederActions>((set) => ({
    items: [],
    total: 0,
    addItem: (item) => (
        set((state) => ({
            total: state.total + item.total,
            items: [...state.items, item]
        }))),
    updateItem: (item, num) => (set((state) => ({
        items: state.items.map((c) => (
            c.cartId === item.cartId ? {
                ...c,
                quantity: (c.quantity + num <= 10 ? c.quantity + num : c.quantity),
                total: (c.quantity + num <= 10 ? c.total + (c.mealPrice * num) : c.total)
            } : c)),
        total: state.total + item.total
    }))),
    remouveItem: (wanted) => (
        set((state) => ({
            items: state.items.filter((item) => wanted.cartId !== item.cartId)
        }))),
    hanleCartAdd: (item) => set((state) => ({
        if (item.quantity <= 1)
            return state,
         
        items: state.items.map((c) => (
            c.cartId === item.cartId ?
                {
                    ...c,
                    quantity: c.quantity < 10 ? c.quantity + 1 : c.quantity,
                    total: c.quantity < 10 ? c.total + c.mealPrice : c.total
                }
                : c


        )
        ),
        total: state.total + item.mealPrice
    })),
    hanleCartMin: (item) => set((state) => ({
        items: state.items.map((c) => (
            c.cartId === item.cartId ? {
                ...c,
                quantity: (c.quantity > 1 ? c.quantity - 1 : c.quantity),
                total: c.quantity > 1 ? c.total - c.mealPrice : c.total ,
            } : c)
        ),
        total: state.total - item.mealPrice
    })),
    print: (items) => items.forEach((p) => console.log(p)),
}));

export default useCount;
