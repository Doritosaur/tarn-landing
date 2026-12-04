import * as motion from "motion/react-client";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

import { Summits } from "./summits";

/** One orchestrated entrance: each line rises in turn. */
const rise = (i: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay: i * 0.1, ease: [0.2, 0.7, 0.2, 1] as const },
});

export function Hero() {
  return (
    <>
      <header className="pad pt-[clamp(40px,7vw,72px)] pb-12 text-center">
        <motion.div
          {...rise(0)}
          className="border-azure-line text-graphite-2 inline-flex items-center gap-2 border bg-[#f7faff] px-3 py-1.5 text-xs"
        >
          <i className="bg-azure ring-azure/20 size-[7px] rounded-full ring-[3px]" />
          Announcing {SITE.name} 2: <b className="text-ink font-medium">live buying signals</b>
        </motion.div>
        <motion.h1
          {...rise(1)}
          className="display mt-[30px] text-[clamp(34px,6.4vw,68px)] leading-[1.12] tracking-[-0.045em]"
        >
          <span className="block">Know who to sell to</span>
          <span className="dots block">before they know you.</span>
        </motion.h1>
        <motion.p {...rise(2)} className="text-graphite mx-auto mt-6 max-w-[520px]">
          An AI go-to-market system. It studies your best deals, ranks every company that looks like
          them, watches for buying signals, and drafts the outreach for you to approve.
        </motion.p>
        <motion.div {...rise(3)} className="mt-8">
          <Link
            href="/demo"
            className={cn(
              buttonVariants({ size: "lg" }),
              "hover:bg-azure h-12 gap-3 px-6 text-base",
            )}
          >
            Get early access <span aria-hidden>↗</span>
          </Link>
          <p className="text-graphite mt-6 text-[13px]">2,400+ revenue teams already on the list</p>
        </motion.div>
      </header>
      <Summits className="border-line h-[clamp(340px,42vw,470px)] border-y" />
    </>
  );
}
