export interface RecentOrdersResponse{
    orderId: number,
    type: string,
    time: string,
    amount: number | null
}