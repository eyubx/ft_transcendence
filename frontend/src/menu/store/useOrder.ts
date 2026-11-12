


import { api } from "@/app/lib/http";
import { DnaIcon } from "lucide-react";
import { create } from "zustand";
import { persist } from "zustand/middleware"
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


type OrederActions = {
    total: number;
    items: orderitem[];
    tableId: number;
    addItem: (item: orderitem) => void;
    remouveItem: (wanted: orderitem) => void;
    hanleCartAdd: (item: orderitem) => void;
    hanleCartMin: (item: orderitem) => void;
    updateItem: (item: orderitem, num: number) => void;
    submit: (setOpen: React.Dispatch<React.SetStateAction<boolean>>) => void;
    setTable: (id: number) => void;
    dinIn: () => void;
    takeAway: () => void;
    type: string;
}



export const useOrder = create<OrederActions>()(
    persist(

        (set, get) => ({

            items: [],
            total: 0,
            type: "",
            tableId: 0,
            dinIn: () => (
                set({ type: "DINE_IN" })
            ),
            takeAway: () => (
                set({ type: "TAKE_AWAY" })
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

            hanleCartMin: (item: orderitem) =>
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
                const Send = async (order : any) => {
                    await api.post("/menu/orders", order);
                }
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
                    Send(order);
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

export default useOrder;
