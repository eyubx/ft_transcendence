import { api } from "@/app/lib/http";
import { create } from "zustand";
import { persist } from "zustand/middleware"
import type { orderitem, OrederActions } from "../types/types";
import type { Product } from "../types/types";
import { useCountNote } from "./useCountNote";
// import { useSupplementPrice } from "./useSupplementPrice";
import { useSupplement } from "./useSupplement";
import { omit, isEqual } from "lodash";
import { useOrderStatus } from "./useOrderStatus";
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
                set({ type: "TAKEAWAY" })
            ),
            setTable: (id: number) => (
                set((state) => ({
                    tableId: state.tableId = id,
                }))
            ),
            addItem: (item) => (
                console.log("item.price : " + item.price),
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
            createOrderItem: async (c: Product) => {

                const supptotal = useSupplement.getState().supplements.reduce((sum, supp) => sum + supp.price, 0);
                const newordr: orderitem = {
                    cartId: crypto.randomUUID(),
                    foodId: c.id,
                    name: c.title,
                    quantity: useCountNote.getState().counter,
                    note: useCountNote.getState().note,
                    image: c.image,
                    price: c.price + supptotal,
                    total: (c.price + supptotal) * useCountNote.getState().counter,
                    options: useSupplement.getState().supplements,
                }

                const isexist = useOrder.getState().items.find(ords => isEqual(omit(ords, ["quantity", "total", "cartId"]), omit(newordr, ["total", "quantity", "cartId"])));
                isexist != null ? useOrder.getState().updateItem(isexist, newordr.quantity) : useOrder.getState().addItem(newordr);
                useCountNote.setState({ counter: 1, note: '' });
                useSupplement.setState({ supplements: [] });
            },
            remouveItem: (wanted) => (
                set((state) => ({
                    items: state.items.filter((item) => wanted.cartId !== item.cartId),
                    total: state.total - wanted.total,
                }))),

            hanleCartAdd: (item: orderitem) =>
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
            resetorder: () => {
                set((state) => ({
                    items: state.items = [],
                    total: state.total = 0,
                    type: state.type = "",
                    tableId: state.tableId = 0,
                }
                ))
            },
            hanleCartMin: (item: orderitem) =>
                set((state) => {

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
                console.log("useOrderStatus.getState().sessionId : ", useOrderStatus.getState().sessionId);
                const order =
                {
                    table: get().tableId,
                    type: get().type,
                    sessionId: useOrderStatus.getState().sessionId,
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
                    try {
                        const res = await api.post("/menu/orders", order);
                        console.log("res.data : ", res.data);
                        useOrderStatus.getState().updateOrders(res.data)
                        console.log("useOrderStatus.getState().orders : ", useOrderStatus.getState().orders);
                        set({ items: [], total: 0 })
                        setOpen(false);

                    } catch (error) {
                        console.log(error);
                    }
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
