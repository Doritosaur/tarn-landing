import type { ReactNode } from "react";

import type { FieldName } from "@/lib/dither/fields";
import { cn } from "@/lib/utils";

import { DemoButton } from "./demo-button";
import { Dither } from "./dither";

type Props = {
  title: ReactNode;
  cta?: string;
  href?: string;
  field?: FieldName;
  cell?: number;
  contrast?: number;
  animate?: boolean;
  className?: string;
};

/** Dark closing banner: dithered artwork behind a headline and one button. */
export function CtaBanner({
  title,
  cta = "Book a demo",
  href = "/demo",
  field = "spiral",
  cell = 3,
  contrast = 1.8,
  animate,
  className,
}: Props) {
  return (
    <Dither
      field={field}
      ink="pale"
      cell={cell}
      contrast={contrast}
      animate={animate}
      className={cn(
        "grid h-[clamp(380px,48vw,520px)] place-items-center bg-[#0b1f4d] text-center text-white",
        className,
      )}
    >
      <div className="relative p-6">
        <h2 className="display text-[clamp(28px,4.6vw,52px)] leading-[1.12] tracking-[-0.045em] [text-shadow:0_0_30px_rgb(11_31_77/.9)]">
          {title}
        </h2>
        <DemoButton href={href} className="!text-ink [&>span]:bg-azure-tint mt-8 bg-white">
          {cta}
        </DemoButton>
      </div>
    </Dither>
  );
}
