import type {OrderItem} from "@/cashier/interface/orderItem";

export interface LiveOrder {
    orderId: number,
    orderType: 'DINE_IN' | 'TAKEAWAY',
    status: 'IDLE' | 'PREPARING' | 'PREPARED' | 'SERVED' | 'FAILED' | 'PAID' | 'UNKNOWN',
    createAt: string,
    tableName: string | null,
    totalPrice: number,
    items: OrderItem[]
}

export interface LiveOrders{
    countTakeaway: number,
    countDineIn: number,
    countAll:number,
    countNew: number,
    countPreparing: number
    countReady: number,
    totalPrice: number,
    liveOrders: LiveOrder[]
}
