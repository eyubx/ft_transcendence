import { api } from "@/app/lib/http";
import { create } from "zustand";
import {persist} from "zustand/middleware"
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
export type orderitem = {
    cartId: string,
    foodId: number,
    image: string,
    name: string
    quantity: number,
    price: number,
    options: SupplementProduct[],
    note: string,
    total: number,
}
export const useCount = create<countActions>((set) => ({
    counter: 1,
    increment: () => set((state) => ({ counter: Math.min(state.counter + 1, 10) })),
    decrement: () => set((state) => ({ counter: Math.max(state.counter - 1, 1) })),
    reset: () => set((state) => ({ counter: state.counter = 1 })),
}));

enum ordertype {
    din_in = 'DIN_IN',
    take_away = 'TAKE_AWAY',
}


type OrederActions = {
    total: number;
    items: orderitem[];
    tableId: number;
    addItem: (item: orderitem) => void;
    remouveItem: (wanted: orderitem) => void;
    hanleCartAdd: (item: orderitem) => void;
    hanleCartMin: (item: orderitem) => void;
    updateItem: (item: orderitem, num: number) => void;
    submit: (setOpen : React.Dispatch<React.SetStateAction<boolean>>) => void;
    setTable: (id: number) => void;
    dinIn: () => void;
    takeAway: () => void;
    type: ordertype;
}
export const useOrderItem = create<OrederActions>()(
    persist(

        (set, get) => ({

            items: [],
            total: 0,
            type: 0,
            tableId: 0,
            dinIn: () => (
                set((state) => ({
                    type: state.type = ordertype.DIN_IN,
                }))
            ),
            takeAway: () => (
                set((state) => ({
                    type: state.type = ordertype.TAKE_AWAY,
                }))
            ),
            setTable: (id: number) => (
                set((state) => ({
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

            hanleCartMin: (item : orderitem) =>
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
            submit: async (setOpen) => {
                if (get().items.length === 0)
                    return;
                console.log("tabeleid : " + get().tableId);
                const order =
                {
                    table: get().tableId,
                    type: get().type,
                    items: get().items.map(item => ({
                        id: item.foodId,
                        note: item.note,
                        quantity: item.quantity,
                        supplements: item.options.map(option => ({
                            id: option.supplement.id
                        }))

                    }))
                }
                if (order.items.length !== 0) {
                    api.post("/menu/orders", order).then(() => console.log("the request whas ned ")).catch(() => console.log("the request was faild"));
                    setOpen(false);
                    set({ items: [], total: 0 })
                }
            },
        })
        ,
        {
            name: "order-storage",
            partialize: (state) => ({
                items: state.items,
                total: state.total,
                type: state.type,
                tableId: state.tableId,
            }),
        }

    )
);

export default useCount;
