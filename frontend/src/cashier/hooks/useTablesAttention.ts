import { publicApi } from "@/app/lib/http";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import type { RestaurantTables} from "../interface/RestaurantTable";

export default function useTablesAttention() {
    const queryClient = useQueryClient();
    
    const mutation = useMutation({
        mutationFn: (tableId: number) =>
        {
            return publicApi.patch(`/api/cashier/tables/${tableId}/attention`);
        },
        onSuccess: (_data, tableId:number) =>
        {
            queryClient.setQueryData(['cashier', 'tables'] , (oldTables : RestaurantTables) => 
            {
                if (!oldTables) return oldTables;
                
                return {...oldTables, needAttentionCount: oldTables.needAttentionCount - 1 , tables: oldTables.tables.map(
                    (table) => (table.id === tableId ? {...table , needAttention: false } : table)
                )}
            })
        }
    })
    return mutation;
}