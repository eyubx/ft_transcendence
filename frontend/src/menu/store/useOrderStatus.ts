import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { OrderStatusStore } from "../types/types";
export const useOrderStatus = create<OrderStatusStore>()(
  persist(
    (set) => ({
      sessionId: null,
      orders: [],
      setSession: (sessionId) =>
        set((state) =>
          state.sessionId === sessionId ? state : { sessionId, orders: [] }
        ),

      updateOrders: (newOrder) =>
        set((state) => {
          const orders = state.orders.filter((order) => order.orderId !== newOrder.orderId);
          return { orders: newOrder.status === "FAILED" ? orders : [...orders, newOrder],
           };
        }),

      clearOrders: () => set({ orders: [], sessionId: null }),
    }),
    {
      name: "order-status"
    }
  )
);
