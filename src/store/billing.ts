import { create } from "zustand";

type BillingState = { yearly: boolean; setYearly: (yearly: boolean) => void };

export const useBilling = create<BillingState>()((set) => ({
  yearly: false,
  setYearly: (yearly) => set({ yearly }),
}));
