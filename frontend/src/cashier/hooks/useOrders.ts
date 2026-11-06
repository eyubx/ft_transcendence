import {useQuery, type UseQueryResult} from "@tanstack/react-query";
import {publicApi} from "@/app/lib/http";
import type {LiveOrders} from "@/cashier/interface/liveOrders";


const  fetchOrders = async (): Promise<LiveOrders> => {
    const response = await publicApi.get<LiveOrders>('api/cashier/orders');
    return response.data;
}
export const useOrders = (): UseQueryResult<LiveOrders, Error>  => {
    const query = useQuery({
        queryKey:['cashier', 'orders'],
        queryFn: fetchOrders,
        staleTime : 1000 * 60 * 10,
        });
    return query;
}
 
