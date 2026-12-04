import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function SectionHead({
  title,
  text,
  center,
}: {
  title: string;
  text?: ReactNode;
  center?: boolean;
}) {
  return (
    <div className={cn("pad pt-[clamp(56px,8vw,96px)]", center && "text-center")}>
      <h2
        className={cn("display max-w-[640px] text-[clamp(26px,3.8vw,40px)]", center && "mx-auto")}
      >
        {title}
      </h2>
      {text && (
        <p className={cn("text-graphite mt-4 max-w-[500px]", center && "mx-auto")}>{text}</p>
      )}
    </div>
  );
}

/** Big numbers in a row, split by hairlines. Each item is [number, unit, label]. */
export function Metrics({ items, label }: { items: [string, string, string][]; label: string }) {
  return (
    <section aria-label={label} className="border-line grid border-t sm:grid-cols-2 lg:grid-cols-4">
      {items.map(([n, unit, text]) => (
        <div
          key={text}
          className="border-line border-b px-[clamp(20px,3vw,32px)] py-10 lg:border-r lg:border-b-0 lg:last:border-r-0"
        >
          <b className="display block text-[clamp(30px,4vw,44px)] leading-none tracking-[-0.05em]">
            {n}
            <em className="text-azure not-italic">{unit}</em>
          </b>
          <span className="text-graphite mt-3 block max-w-[200px] text-sm">{text}</span>
        </div>
      ))}
    </section>
  );
}

/** Short principles in hairline-divided columns. Each item is [title, text]. */
export function Values({ items, className }: { items: [string, string][]; className?: string }) {
  return (
    <div
      className={cn(
        "border-line grid border-t sm:grid-cols-2",
        items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4",
        className,
      )}
    >
      {items.map(([title, text]) => (
        <div
          key={title}
          className="border-line border-b p-[clamp(24px,3vw,36px)] lg:border-r lg:border-b-0 lg:last:border-r-0"
        >
          <h3 className="text-[17px] font-medium tracking-tight">{title}</h3>
          <p className="text-graphite mt-2 text-[15px]">{text}</p>
        </div>
      ))}
    </div>
  );
}

/** Customer quotes. Each item is [quote, name, role]. */
export function Wall({ items }: { items: [string, string, string][] }) {
  return (
    <div className="border-line mt-9 grid border-t md:grid-cols-3">
      {items.map(([quote, name, role]) => (
        <figure
          key={quote}
          className="border-line flex flex-col justify-between gap-8 border-b p-[clamp(24px,3vw,36px)] md:border-r md:nth-[3n]:border-r-0"
        >
          <blockquote className="text-[16.5px] leading-snug tracking-tight">{quote}</blockquote>
          <cite className="text-graphite text-sm not-italic">
            <b className="text-ink mr-2 font-medium">{name}</b>
            {role}
          </cite>
        </figure>
      ))}
    </div>
  );
}
