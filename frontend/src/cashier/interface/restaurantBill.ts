import type { OrdersInfo } from "./ordersInfo";

export interface RestaurantBill{
    name: string,
    orders: OrdersInfo[],
    paymentSubtotal:number,
    paymentTaxes:number,
    totalPrice: number
}