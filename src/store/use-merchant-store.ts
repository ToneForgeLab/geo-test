import { create } from "zustand";
import { MERCHANTS } from "@/lib/mock-data";

interface MerchantState {
  selectedId: string;
  setSelected: (id: string) => void;
  merchants: typeof MERCHANTS;
}

export const useMerchantStore = create<MerchantState>((set) => ({
  selectedId: MERCHANTS[0].id,
  setSelected: (id) => set({ selectedId: id }),
  merchants: MERCHANTS,
}));
