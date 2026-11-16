import { api } from "@/app/lib/http";
import { create } from "zustand";
import { persist } from "zustand/middleware"
import type { orderitem, OrederActions } from "../types/types";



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
            submit: (setOpen) => {
                if (get().items.length === 0)
                    return;
                const Send = async (order: any) => {
                    try {
                        await api.post("/menu/orders", order);
                    } catch(error) {
                        console.log(error)
                    }
                }
                const order =
                {
                    table: get().tableId,
                    type: get().type,
                    sessionId: localStorage.getItem('sessionId'),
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
