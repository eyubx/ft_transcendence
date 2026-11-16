import type {RecentOrdersResponse} from "./recentOrders"

export interface PageRecentOrdersList{
    content: RecentOrdersResponse[],
    page: {
        size: number,
        number: number,
        totalElements: number,
        totalPages: number
    }
}