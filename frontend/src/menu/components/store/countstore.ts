
import { Table } from "lucide-react";
import { nullable, number } from "zod";
import { create } from "zustand"

type countActions = {
    counter: number;
    increment: () => void;
    decrement: () => void;
    reset: () => void;
};
type SupplementProduct = {
    id: number;
    price: number;
    supplement: {
        id: number;
        title: string;
        type: string;
    };
};
type orderitem = {
    cartId: number,
    foodId: number,
    image: string,
    name: string,
    quantity: number,
    price: number,
    options: SupplementProduct[],
    mealPrice: number,
    note: string,
    total: number,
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
    tableId: number;
    addItem: (item: orderitem) => void;
    remouveItem: (wanted: orderitem) => void;
    hanleCartAdd: (item: orderitem) => void;
    hanleCartMin: (item: orderitem) => void;
    updateItem: (item: orderitem, num: number) => void;
    submit: () => void;
    setTable: (id: number) => void;
    clearCart: () => void;
}

export const useOrderItem = create<OrederActions>((set, get) => ({
    items: [],
    total: 0,
    tableId: 0,

    setTable: (id: number) => (
       set((state) =>({
        tableId: state.tableId = id,
       }))
    ),
    addItem: (item) => (
        set((state) => ({
            total: state.total + item.total,
            items: [...state.items, item]
        }))),

    updateItem: (item, num) => {
        (set((state) => (
            {
                items: state.items.map((c) => (
                    c.cartId === item.cartId ? {
                        ...c,
                        quantity: c.quantity + num,
                        total: c.total + item.price
                    } : c)),
                total: state.total + item.price
            })))

    },
    remouveItem: (wanted) => (
        set((state) => ({
            items: state.items.filter((item) => wanted.cartId !== item.cartId),
            total: state.total - wanted.total,
        }))),

    hanleCartAdd: (item) =>
        set((state) => {
            return {
                items: state.items.map((c) =>
                    c.cartId === item.cartId
                        ? {
                            ...c,
                            quantity: c.quantity + 1,
                            total: c.total + c.price,
                        }

                        : c
                ),

                total: state.total + item.price
            };
        }),

    hanleCartMin: (item) =>
        set((state) => {
            if (item.quantity >= 10)
                return state;

            return {
                items: state.items.map((c) =>
                    c.cartId === item.cartId
                        ? {
                            ...c,
                            quantity: c.quantity > 1 ? c.quantity - 1 : c.quantity,
                            total: c.quantity > 1 ? c.total - item.price : c.total
                        }

                        : c
                ),

                total: item.quantity > 1 ? state.total - item.price : state.total,
            };
        }),
    submit: async () => {
        const order =
        {
            table: get().tableId,
            items: get().items.map(item => ({
                id: item.foodId,
                note: item.note,
                quantity: item.quantity,
                supplements: item.options.map(option => ({
                    id: option.supplement.id
                }))
            }))
        }
        const request = await fetch("http://localhost:8080/api/menu/orders", {
            method: "POST",
            headers: { "content-type": "application/json" },
            body: JSON.stringify(order)
        });
        if (!request.ok)
            throw new Error("faild to create the order");
        set({ items: [], total: 0 })

    },
    clearCart: () => set({ items: [] }),
}));

export default useCount;
