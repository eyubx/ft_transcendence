import {useQuery, type UseQueryResult} from "@tanstack/react-query";
import {api} from "@/app/lib/http";
import type { DailySalesSummary , ReportDateRange} from "@/cashier/interface/dailySalesSummary";




export const useDailySalesSummary = (dateRange: ReportDateRange): UseQueryResult<DailySalesSummary , Error> => {

    const query = useQuery({
        queryKey: ["cashier", "reports", dateRange],
        queryFn : async () => {
            const response = await api.get<DailySalesSummary>("cashier/reports/shift-summary", { params: dateRange });
            return response.data;
        }
    });
    return query;

}