import type { ReactNode } from "react";

import type { FieldName } from "@/lib/dither/fields";
import { cn } from "@/lib/utils";

import { Dither, type Ink } from "./dither";

export function Pill({ children }: { children: ReactNode }) {
  return (
    <div className="border-azure-line text-graphite-2 inline-flex items-center gap-2 border bg-[#f7faff] px-3 py-1.5 text-xs">
      <i className="bg-azure ring-azure/20 size-[7px] rounded-full ring-[3px]" />
      {children}
    </div>
  );
}

type HeadProps = {
  title: ReactNode;
  sub?: string;
  pill?: ReactNode;
  center?: boolean;
  children?: ReactNode;
};

/** Title block that opens every inner page. */
export function PageHead({ title, sub, pill, center, children }: HeadProps) {
  return (
    <header
      className={cn(
        "pad pt-[clamp(40px,7vw,72px)] pb-[clamp(36px,5vw,56px)]",
        center && "text-center",
      )}
    >
      {pill && (
        <div className="mb-[22px]">
          <Pill>{pill}</Pill>
        </div>
      )}
      <h1
        className={cn(
          "display text-[clamp(32px,5.4vw,56px)] leading-[1.1] tracking-[-0.045em]",
          center && "mx-auto max-w-[900px]",
        )}
      >
        {title}
      </h1>
      {sub && (
        <p className={cn("text-graphite mt-[22px] max-w-[540px]", center && "mx-auto")}>{sub}</p>
      )}
      {children}
    </header>
  );
}

type BandProps = {
  field: FieldName;
  ink?: Ink;
  cell?: number;
  contrast?: number;
  animate?: boolean;
  className?: string;
};

/** A full-width strip of dithered graphics between sections. */
export function Band({ className, ...rest }: BandProps) {
  return (
    <Dither
      cell={3}
      {...rest}
      className={cn("border-line h-[clamp(150px,20vw,230px)] border-t", className)}
    />
  );
}
