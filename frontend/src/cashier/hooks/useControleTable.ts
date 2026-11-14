import { create } from "zustand";
import type { RestaurantTablesInfo } from "@/cashier/interface/restaurantTable";

interface ControleTableState {
  attentionTables: RestaurantTablesInfo[];
  isDialogOpen: boolean;
  setNeedAttentionTables: (tables: RestaurantTablesInfo[]) => void;
  setDialogOpen: (open: boolean) => void;
}

export const useControleTable = create<ControleTableState>((set) => ({
  attentionTables: [],
  isDialogOpen: false,
  setNeedAttentionTables: (tables) => set((state) => {
    const previousIds = new Set(state.attentionTables.map((table) => table.id));
    const hasNewRequest = tables.some((table) => !previousIds.has(table.id));
    const allRequestsCleared = state.attentionTables.length > 0 && tables.length === 0;
    return {
      attentionTables: tables,
      isDialogOpen: hasNewRequest || (state.isDialogOpen && !allRequestsCleared),
    };
  }),
  setDialogOpen: (isDialogOpen) => set({ isDialogOpen }),
}));
