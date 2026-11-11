import type {RecentOrdersResponse} from "./recentOrdersResponse";

export interface ShiftSummaryResponse {
    shiftId: number,
    totalSales: number,
    totalOrders: number,
    countTakeawayOrders: number,
    countDineInOrders: number,
    totalTakeawaySales: number,
    totalDineInSales: number,
    recentOrdersList: RecentOrdersResponse[],

}