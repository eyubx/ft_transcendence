export type ReportOrderType = "ALL" | "DINE_IN" | "TAKEAWAY";

export interface RecentOrdersResponse{
    orderId: number,
    type: string,
    time: string,
    amount: number | null
}
