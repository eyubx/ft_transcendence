import type { OrderItem } from "./orderItem";

export interface OrdersInfo{
    orderId: number,
    orderStatus: 'IDLE' | 'PREPARING' | 'PREPARED' | 'SERVED' | 'FAILED' | 'PAID' | 'UNKNOWN',
    items: OrderItem[],
}