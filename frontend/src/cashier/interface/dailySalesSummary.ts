export interface ReportDateRange {
    startDate: string;
    endDate: string;
}

export interface ShiftSummaryResponse {
    date: string,
    totalSales: number,
    totalOrders: number,
    countTakeawayOrders: number,
    countDineInOrders: number,
    totalTakeawaySales: number,
    totalDineInSales: number
    // recentOrdersList: {
    //     content: RecentOrdersResponse[],
    //     page: {
    //         size: number,
    //         number: number,
    //         totalElements: number,
    //         totalPages: number,
    //     },
    // },

}