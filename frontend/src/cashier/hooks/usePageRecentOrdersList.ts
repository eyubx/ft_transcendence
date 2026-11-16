import {useQuery, type UseQueryResult} from "@tanstack/react-query";
import {api} from "@/app/lib/http";
import type { PageRecentOrdersList } from "../interface/pageRecentOrdersList";

export const usePageRecentOrdersList = (page: number, size: number) :UseQueryResult<PageRecentOrdersList, Error> => {

    const query = useQuery({
        queryKey: ["Cashier", "Reports", page, size],
        queryFn: async () => {
            const response = await api.get("cashier/reports/recentOrders", {params: {page, size}});
            return response.data;
        },
    })
    return query;
}