import type { Metadata } from "next";

import { DemoForm } from "@/components/demo-form";
import { Dither } from "@/components/dither";

export const metadata: Metadata = {
  title: "Book a demo",
  description: "Thirty minutes with the team. Bring a CRM export and we will rank it live.",
};

export default function DemoPage() {
  return (
    <section className="grid md:grid-cols-2">
      <div className="pad flex flex-col justify-center gap-4 py-[clamp(48px,8vw,96px)]">
        <h1 className="display text-[clamp(30px,4.4vw,48px)] leading-[1.1] tracking-[-0.045em]">
          See it on your own pipeline.
        </h1>
        <p className="text-graphite max-w-[420px]">
          Thirty minutes with someone on the team. Bring a CRM export if you like, and we will rank
          it live.
        </p>
        <DemoForm />
      </div>
      <Dither
        field="mountains"
        cell={2}
        contrast={1.45}
        className="border-line min-h-[320px] border-t md:border-t-0 md:border-l"
      />
    </section>
  );
}
