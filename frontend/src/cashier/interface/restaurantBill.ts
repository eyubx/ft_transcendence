import type { OrdersInfo } from "./ordersInfo";

export interface RestaurantBill{
    name: string,
    orderType: "DINE_IN" | "TAKEAWAY",
    orders: Pick<OrdersInfo, "orderId" | "items">[],
    paymentSubtotal:number,
    paymentTaxes:number,
    totalPrice: number
}
