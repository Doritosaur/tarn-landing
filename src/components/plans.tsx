"use client";

import Link from "next/link";

import { type Plan, PLANS } from "@/content/pricing";
import { cn } from "@/lib/utils";
import { useBilling } from "@/store/billing";

import { DemoButton } from "./demo-button";

export function BillingToggle() {
  const { yearly, setYearly } = useBilling();
  const btn = (on: boolean) =>
    cn(
      "px-4 py-2 text-sm transition-colors",
      on ? "bg-ink text-white" : "text-graphite-2 hover:text-ink",
    );
  return (
    <div
      role="group"
      aria-label="Billing period"
      className="border-line bg-paper mt-8 inline-flex border"
    >
      <button aria-pressed={!yearly} onClick={() => setYearly(false)} className={btn(!yearly)}>
        Monthly
      </button>
      <button aria-pressed={yearly} onClick={() => setYearly(true)} className={btn(yearly)}>
        Yearly <small className={yearly ? "text-azure-line" : "text-azure"}>save 20%</small>
      </button>
    </div>
  );
}

function PlanCard({ plan }: { plan: Plan }) {
  const yearly = useBilling((s) => s.yearly);
  return (
    <div
      className={cn(
        "border-line flex flex-col gap-4 border-b p-[clamp(24px,3vw,36px)] md:border-r md:border-b-0 md:last:border-r-0",
        plan.featured && "bg-azure-tint",
      )}
    >
      <h3 className="flex items-center gap-2.5 text-lg font-medium">
        {plan.name}
        {plan.featured && (
          <span className="bg-azure px-2 py-0.5 text-xs font-normal text-white">Most teams</span>
        )}
      </h3>
      <div className="display text-[40px] tracking-[-0.05em]">
        {plan.price ? `$${plan.price[yearly ? 1 : 0]}` : "Custom"}
        {plan.price && (
          <small className="text-graphite font-sans text-sm tracking-normal"> / seat / month</small>
        )}
      </div>
      <p className="text-graphite text-[15px]">{plan.blurb}</p>
      <ul className="grid flex-1 gap-2 text-[15px]">
        {plan.features.map((f) => (
          <li
            key={f}
            className="before:bg-azure flex gap-2.5 before:mt-[9px] before:size-[7px] before:flex-none"
          >
            {f}
          </li>
        ))}
      </ul>
      {plan.featured ? (
        <DemoButton className="justify-center py-3.5">{plan.cta}</DemoButton>
      ) : (
        <Link
          href="/demo"
          className="border-line bg-paper hover:border-azure hover:text-azure-2 border px-[18px] py-3 text-center text-[15px] transition-colors"
        >
          {plan.cta}
        </Link>
      )}
    </div>
  );
}

export function Plans() {
  return (
    <div className="border-line grid border-t md:grid-cols-3">
      {PLANS.map((p) => (
        <PlanCard key={p.name} plan={p} />
      ))}
    </div>
  );
}
