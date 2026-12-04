import type { Metadata } from "next";

import { SectionHead } from "@/components/blocks";
import { CtaBanner } from "@/components/cta-banner";
import { Faq } from "@/components/faq";
import { SeatCalculator } from "@/components/graphics/seat-calculator";
import { PageHead } from "@/components/page-head";
import { BillingToggle, Plans } from "@/components/plans";
import { BILLING_FAQ, COMPARE } from "@/content/pricing";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Per-seat pricing with unlimited accounts. Compare Team, Scale and Enterprise plans.",
};

const PLAN_NAMES = ["Team", "Scale", "Enterprise"];

function Cell({ v }: { v: boolean | string }) {
  if (typeof v === "string") return <>{v}</>;
  return v ? (
    <span aria-label="Included" className="text-azure">
      ✓
    </span>
  ) : (
    <span aria-label="Not included" className="text-graphite">
      –
    </span>
  );
}

function CompareTable() {
  return (
    <div className="pad mt-9 overflow-x-auto">
      <table className="w-full min-w-[560px] border-collapse text-[15px]">
        <thead>
          <tr className="border-line border-b text-left">
            <th className="py-3" />
            {PLAN_NAMES.map((n) => (
              <th key={n} className="w-[18%] py-3 font-medium">
                {n}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {COMPARE.map((row) =>
            "group" in row ? (
              <tr key={row.group}>
                <th
                  colSpan={4}
                  className="text-azure pt-7 pb-2 text-left font-mono text-[13px] font-medium"
                >
                  {row.group}
                </th>
              </tr>
            ) : (
              <tr key={row.name} className="border-line border-b">
                <th className="py-3 text-left font-normal">{row.name}</th>
                {row.vals.map((v, i) => (
                  <td key={PLAN_NAMES[i]} className="text-graphite-2 py-3">
                    <Cell v={v} />
                  </td>
                ))}
              </tr>
            ),
          )}
        </tbody>
      </table>
    </div>
  );
}

export default function PricingPage() {
  return (
    <>
      <PageHead
        center
        title="Pricing that follows your team, not your list."
        sub="Pay per seat. Every plan includes unlimited accounts and unlimited signals."
      >
        <BillingToggle />
      </PageHead>
      <Plans />
      <section className="border-line border-t">
        <SectionHead title="What it costs your team." />
        <SeatCalculator />
        <div className="h-[clamp(40px,6vw,72px)]" />
      </section>
      <section className="border-line border-t">
        <SectionHead title="Compare plans" />
        <CompareTable />
        <div className="h-[clamp(40px,6vw,72px)]" />
      </section>
      <Faq title="Billing questions." items={BILLING_FAQ} />
      <CtaBanner
        title={
          <>
            Start with a pilot
            <br />
            on your own accounts.
          </>
        }
        field="blob"
        contrast={1.6}
        animate
      />
    </>
  );
}
