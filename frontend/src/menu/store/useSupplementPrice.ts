import { create } from "zustand";
type supplementPricetype = {
    SuppPrice: number,
    updatePrace: (val: number) => void;

}
export const useSupplementPrice = create<supplementPricetype>((set) => ({

    SuppPrice: 0,
    updatePrace: (val: number) => set({ SuppPrice: val })
}))