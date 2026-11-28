import {useQuery, type UseQueryResult} from "@tanstack/react-query";
import { api } from "@/app/lib/http";
import type { SessionBill } from "../interface/sessionBill";
import { useDrawer } from "../store/useDrawer";

const getSeesionBill = async (tableId:number): Promise<SessionBill> => {
    const response = await api.get<SessionBill>(`cashier/tables/${tableId}/bill`);
    return response.data;
}
export function useSessionBill(tableId:number , enabled:boolean) : UseQueryResult<SessionBill, Error>
{
    const drawerClose = useDrawer((state) => state.close);
    const query = useQuery({
        queryKey:["cashier", "table" , tableId, "bill"],
        queryFn: () => getSeesionBill(tableId),
        enabled: enabled,
    
    })
    
    if (query.isSuccess) { drawerClose();}
    return query;
}