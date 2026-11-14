import {useQuery, type UseQueryResult} from "@tanstack/react-query";
import {api} from "@/app/lib/http";
import type {RestaurantTables} from "@/cashier/interface/restaurantTable";


const  fetchRestaurentTable = async (): Promise<RestaurantTables> => {
    const response = await api.get<RestaurantTables>('cashier/tables');
    return response.data;
}
export const useRestaurentTables = (): UseQueryResult<RestaurantTables, Error> => {
    
    const query = useQuery({ queryKey:['cashier', 'tables'],
    queryFn: fetchRestaurentTable, 
    staleTime : 1000 * 60 * 10
    });

    return query;
}