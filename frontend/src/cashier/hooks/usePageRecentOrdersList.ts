import {useQuery, type UseQueryResult} from "@tanstack/react-query";
import {api} from "@/app/lib/http";
import type { ReportDateRange } from "../interface/dailySalesSummary";
import type { PageRecentOrdersList } from "../interface/pageRecentOrdersList";
import type { ReportOrderType } from "../interface/recentOrders";

export const usePageRecentOrdersList = (page: number, size: number, dateRange: ReportDateRange, type: ReportOrderType = "ALL") :UseQueryResult<PageRecentOrdersList, Error> => {

    const query = useQuery({
        queryKey: ["cashier", "reports", "orders", dateRange, page, size, type],
        queryFn: async () => {
            const response = await api.get<PageRecentOrdersList>("cashier/reports/recentOrders", {
                params: { ...dateRange, page, size, type: type === "ALL" ? undefined : type },
            });
            return response.data;
        },
    })
    return query;
}
