import {useQuery, type UseQueryResult} from "@tanstack/react-query";
import {api} from "@/app/lib/http";
import type { ReportDateRange, ShiftSummaryResponse } from "@/cashier/interface/dailySalesSummary";


export const useDailySalesSummary = (dateRange: ReportDateRange): UseQueryResult<ShiftSummaryResponse , Error> => {

    const query = useQuery({
        queryKey: ["cashier", "reports", dateRange],
        queryFn : async () => {
            const response = await api.get<ShiftSummaryResponse>("cashier/reports/shift-summary", { params: dateRange });
            return response.data;
        }
    });
    return query;

}