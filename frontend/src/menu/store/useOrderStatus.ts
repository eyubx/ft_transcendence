import { create } from "zustand";
import { persist } from "zustand/middleware";

export type OrderStatus = {
  orderId: number;
  status: string;
  message: string;
  type: string;
  tableName: string | null;
};

type OrderStatusStore = {
  sessionId: string | null;
  orders: OrderStatus[];
  setSession: (sessionId: string | null) => void;
  updateOrders: (orders: OrderStatus) => void;
  clearOrders: () => void;
};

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

          return { orders: newOrder.status === "FAILED" ? orders : [...orders, newOrder] };
        }),

      clearOrders: () => set({ orders: [] , sessionId : null}),
    }),
    {
      name: "order-status"
    }
  )
);
