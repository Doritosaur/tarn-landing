"use client";

import { type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLeads } from "@/store/leads";

const FIELDS = [
  { name: "name", label: "Name", type: "text", placeholder: "Dana Whitfield" },
  { name: "email", label: "Work email", type: "email", placeholder: "dana@company.com" },
  { name: "team", label: "Team size", type: "text", placeholder: "12 reps" },
];

export function DemoForm() {
  const { status, submit } = useLeads();
  const state = status.demo;

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    void submit("demo", data);
  };

  if (state === "done")
    return (
      <p role="status" className="text-azure-2">
        Thanks. We will reply within one working day.
      </p>
    );
  return (
    <form onSubmit={onSubmit} className="grid max-w-sm gap-4">
      {FIELDS.map((f) => (
        <label key={f.name} className="grid gap-1.5 text-sm">
          {f.label}
          <Input
            name={f.name}
            type={f.type}
            placeholder={f.placeholder}
            required
            className="h-11"
          />
        </label>
      ))}
      {state === "error" && (
        <p role="alert" className="text-destructive text-sm">
          Something went wrong. Check your email and try again.
        </p>
      )}
      <Button
        type="submit"
        size="lg"
        disabled={state === "sending"}
        className="hover:bg-azure h-11"
      >
        {state === "sending" ? "Sending" : "Request a demo"}
      </Button>
    </form>
  );
}
