import { create } from "zustand";

type NavState = {
  /** label of the open dropdown, if any */
  open: string | null;
  mobile: boolean;
  setOpen: (label: string | null) => void;
  toggleMobile: () => void;
  closeAll: () => void;
};

export const useNav = create<NavState>()((set) => ({
  open: null,
  mobile: false,
  setOpen: (open) => set({ open }),
  toggleMobile: () => set((s) => ({ mobile: !s.mobile, open: null })),
  closeAll: () => set({ open: null, mobile: false }),
}));
