import {useQuery, type UseQueryResult} from "@tanstack/react-query";
import { publicApi } from "@/app/lib/http";
import type { SessionBill } from "../interface/sessionBill";

const getSeesionBill = async (tableId:number): Promise<SessionBill> => {
    const response = await publicApi.get<SessionBill>(`api/cashier/tables/${tableId}/bill`);
    return response.data;
}
export function useSessionBill(tableId:number , enabled:boolean) : UseQueryResult<SessionBill, Error>
{
    const query = useQuery({
        queryKey:["cashier", "table" , tableId, "bill"],
        queryFn: () => getSeesionBill(tableId),
        enabled: enabled,
        staleTime: 1000 * 60
    })
    
    return query;
}