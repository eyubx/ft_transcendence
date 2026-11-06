import type {RestaurantTablesInfo} from "./RestaurantTable";
import type {OrdersInfo} from "./ordersInfo";

export interface SessionBill{
    sessionId: number,
    restaurantTableInfo: RestaurantTablesInfo,
    startedAt:string,
    waiterName: string,
    orders: OrdersInfo[],
    paymentSubtotal:number,
    paymentTaxes:number
}