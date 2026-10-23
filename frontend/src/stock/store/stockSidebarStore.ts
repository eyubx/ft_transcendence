import { create } from "zustand";

interface StockUiState {
  sidebarCollapsed: boolean;
  toggleSidebar: () => void;
}

export const useStockUiStore = create<StockUiState>((set) => ({
  sidebarCollapsed: false,

  toggleSidebar: () =>
    set((state) => ({
      sidebarCollapsed: !state.sidebarCollapsed,
    })),
}));
