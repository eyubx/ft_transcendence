import type { OrderItem } from "./orderItem";

export interface OrdersInfo{
    orderId: number,
    status: 'IDLE' | 'PREPARING' | 'PREPARED' | 'SERVED' | 'FAILED' | 'PAID' | 'UNKNOWN',
    items: OrderItem[],
}
