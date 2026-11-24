import { create } from "zustand";
import { persist } from "zustand/middleware";

export type OrderStatus = {
  orderId: number;
  status: string;
  message?: string;
  type?: string;
  tableName?: string;
};

type OrderStatusStore = {
  orders: OrderStatus[];
  updateOrders: (orders: OrderStatus[]) => void;
  clearOrders: () => void;
};

export const useOrderStatus = create<OrderStatusStore>()(
  persist(
    (set) => ({
      orders: [],

      updateOrders: (newOrders) =>
        set((state) => {
          const orders = [...state.orders];

          newOrders.forEach((newOrder) => {
            const index = orders.findIndex(
              (order) => order.orderId === newOrder.orderId
            );

            if (index === -1) {
              orders.push(newOrder);
            } else {
              orders[index] = {
                ...orders[index],
                ...newOrder,
              };
            }
          });

          return { orders };
        }),

      clearOrders: () => set({ orders: [] }),
    }),
    {
      name: "order-status",
    }
  )
);