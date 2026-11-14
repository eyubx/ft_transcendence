import {create} from "zustand";
import type { RestaurantTablesInfo } from "@/cashier/interface/restaurantTable";
interface ControleTableState {
    attentionTables: RestaurantTablesInfo[] | null;
    setNeedAttentionTables: (table: RestaurantTablesInfo[]) => void;
    clearTable: (tableId: number) => void;
}

export const useControleTable = create<ControleTableState>((set) => ({

    attentionTables : [] ,

    setNeedAttentionTables : (table : RestaurantTablesInfo[]) => set((status) => 
        ({attentionTables : [...status.attentionTables?? [] , ...table]})) ,

    clearTable : (tableId: number) => set((status) => (
        {attentionTables: status.attentionTables?.filter((table) => table.id !== tableId) }
    ))
}))