import {useQuery, type UseQueryResult} from "@tanstack/react-query";
import {api} from "@/app/lib/http";
import type { ReportDateRange } from "../interface/dailySalesSummary";
import type { PageRecentOrdersList } from "../interface/pageRecentOrdersList";

export const usePageRecentOrdersList = (page: number, size: number, dateRange: ReportDateRange) :UseQueryResult<PageRecentOrdersList, Error> => {

    const query = useQuery({
        queryKey: ["cashier", "reports", "orders", dateRange, page, size],
        queryFn: async () => {
            const response = await api.get<PageRecentOrdersList>("cashier/reports/recentOrders", { params: { ...dateRange, page, size } });
            return response.data;
        },
    })
    return query;
}
