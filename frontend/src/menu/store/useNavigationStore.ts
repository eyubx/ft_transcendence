import { create } from "zustand";

type NavigationState = {
  isBlocked: boolean;
  blockNavigation: ( ) => void;
  unBlockNavigation: ( ) => void;
};

export const useNavigationStore = create<NavigationState>((set) => ({
  isBlocked: false,
  blockNavigation: () => set({ isBlocked: true }),
  unBlockNavigation: () => set({ isBlocked: false }),
}));