import type { OrderItem } from "@/cashier/interface/orderItem";

export function countOrderItems(items: OrderItem[]): number {
    return items.reduce((total, item) => total + item.quantity, 0);
}
