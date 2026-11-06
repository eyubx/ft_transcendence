import {useQuery, type UseQueryResult} from "@tanstack/react-query";
import {publicApi} from "@/app/lib/http";
import type {RestaurantTables} from "@/cashier/interface/RestaurantTable";


const  fetchRestaurentTable = async (): Promise<RestaurantTables> => {
    const response = await publicApi.get<RestaurantTables>('api/cashier/tables');
    return response.data;
}
export const useRestaurentTables = (): UseQueryResult<RestaurantTables, Error> => {
    
    const query = useQuery({ queryKey:['cashier', 'tables'],
    queryFn: fetchRestaurentTable, 
    staleTime : 1000 * 60 * 10
    });
    return query;
}