import { create } from "zustand";

export type LeadForm = "newsletter" | "demo";
export type Status = "idle" | "sending" | "done" | "error";

type LeadsState = {
  status: Record<LeadForm, Status>;
  submit: (form: LeadForm, payload: Record<string, string>) => Promise<void>;
};

const set_ = (form: LeadForm, status: Status) => (s: LeadsState) => ({
  status: { ...s.status, [form]: status },
});

export const useLeads = create<LeadsState>()((set) => ({
  status: { newsletter: "idle", demo: "idle" },
  submit: async (form, payload) => {
    set(set_(form, "sending"));
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ form, ...payload }),
      });
      set(set_(form, res.ok ? "done" : "error"));
    } catch {
      set(set_(form, "error"));
    }
  },
}));
