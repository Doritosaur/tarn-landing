import type { Metadata } from "next";

import { Metrics, SectionHead, Wall } from "@/components/blocks";
import { CtaBanner } from "@/components/cta-banner";
import { BeforeAfter } from "@/components/graphics/before-after";
import { PageHead } from "@/components/page-head";
import { CASES, QUOTES, RESULTS } from "@/content/customers";

export const metadata: Metadata = {
  title: "Customers",
  description: "How revenue teams use Tarn to find accounts and book more meetings.",
};

function CaseStudies() {
  return (
    <section className="border-line grid border-t md:grid-cols-2">
      {CASES.map((c) => (
        <article key={c.title} className="border-line border-b md:border-r md:nth-[2n]:border-r-0">
          <BeforeAfter {...c.chart} />
          <div className="flex flex-col gap-3 p-[clamp(24px,3vw,36px)]">
            <span className="text-graphite text-[13px]">{c.who}</span>
            <h3 className="display text-[clamp(19px,2vw,24px)] leading-snug">{c.title}</h3>
            <div className="mt-2 flex gap-10">
              {c.nums.map(([n, label]) => (
                <div key={label}>
                  <b className="display block text-[28px] tracking-[-0.05em]">{n}</b>
                  <span className="text-graphite text-[13px]">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}

export default function CustomersPage() {
  return (
    <>
      <PageHead
        title="Teams that stopped guessing."
        sub="From five-person startups to public companies, revenue teams use it to spend their time on the accounts most likely to buy."
      />
      <Metrics items={RESULTS} label="Across customers" />
      <CaseStudies />
      <section>
        <SectionHead title="In their words." />
        <Wall items={QUOTES} />
      </section>
      <CtaBanner title="Be the next case study." field="sphere" contrast={1.5} />
    </>
  );
}
