import { create } from "zustand";

interface StockUiState {
  sidebarCollapsed: boolean;
  mobileMenuOpen: boolean;

  toggleSidebar: () => void;
  toggleMobileMenu: () => void;

  setSidebarCollapsed: (collapsed: boolean) => void;
  setMobileMenuOpen: (open: boolean) => void;

  closeMobileMenu: () => void;
}

export const useStockUiStore = create<StockUiState>((set) => ({
  sidebarCollapsed: false,
  mobileMenuOpen: false,

  toggleSidebar: () =>
    set((state) => ({
      sidebarCollapsed: !state.sidebarCollapsed,
    })),

  toggleMobileMenu: () =>
    set((state) => ({
      mobileMenuOpen: !state.mobileMenuOpen,
    })),

  setSidebarCollapsed: (sidebarCollapsed) =>
    set({ sidebarCollapsed }),

  setMobileMenuOpen: (mobileMenuOpen) =>
    set({ mobileMenuOpen }),

  closeMobileMenu: () =>
    set({ mobileMenuOpen: false }),
}));
