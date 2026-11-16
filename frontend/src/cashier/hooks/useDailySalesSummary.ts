import {useQuery, type UseQueryResult} from "@tanstack/react-query";
import {api} from "@/app/lib/http";
import type {ShiftSummaryResponse} from "@/cashier/interface/dailySalesSummary";


export const useDailySalesSummary = (): UseQueryResult<ShiftSummaryResponse , Error> => {

    const query = useQuery({
        queryKey: ["Cashier", "Reports"],
        queryFn : async () => {
            const response = await api.get("cashier/reports/shift-summary");
            return response.data;
        }
    });
    return query;

}