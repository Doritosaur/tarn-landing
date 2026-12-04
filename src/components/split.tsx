import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SplitProps = {
  id: string;
  title: string;
  text: string;
  bullets: string[];
  reverse?: boolean;
  children: ReactNode;
};

/** Text on one side, an infographic on the other. Equal columns, alternating. */
export function Split({ id, title, text, bullets, reverse, children }: SplitProps) {
  return (
    <div id={id} className="border-line grid scroll-mt-16 border-t md:grid-cols-2">
      <div
        className={cn(
          "flex flex-col justify-center p-[clamp(36px,5vw,64px)_clamp(20px,4vw,48px)]",
          reverse && "md:order-2",
        )}
      >
        <h2 className="display text-[clamp(22px,2.8vw,30px)] leading-tight">{title}</h2>
        <p className="text-graphite mt-3.5 max-w-[430px]">{text}</p>
        <ul className="mt-5 grid gap-2.5 text-[15px]">
          {bullets.map((b) => (
            <li
              key={b}
              className="before:bg-azure flex gap-2.5 before:mt-[9px] before:size-[7px] before:flex-none"
            >
              {b}
            </li>
          ))}
        </ul>
      </div>
      <div
        className={cn(
          "bg-paper max-md:border-line flex max-md:border-t",
          reverse ? "md:border-line md:border-r" : "md:border-line md:border-l",
        )}
      >
        {children}
      </div>
    </div>
  );
}
