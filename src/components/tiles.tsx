import type { FieldName } from "@/lib/dither/fields";
import { cn } from "@/lib/utils";

import { Dither, type Ink } from "./dither";

export type Tile = {
  title: string;
  text: string;
  field: FieldName;
  ink?: Ink;
  contrast?: number;
  seed?: number;
};

/** Dithered artwork above a title and a line of text, in equal hairline-divided columns. */
export function Tiles({ items, square }: { items: Tile[]; square?: boolean }) {
  return (
    <div
      className={cn(
        "border-line mt-9 grid border-t sm:grid-cols-2",
        items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4",
      )}
    >
      {items.map((t) => (
        <article key={t.title} className="border-line border-b sm:border-r lg:last:border-r-0">
          <Dither
            field={t.field}
            ink={t.ink}
            contrast={t.contrast ?? 1.6}
            seed={t.seed}
            className={cn("border-line border-b", square ? "aspect-square" : "aspect-[4/3]")}
          />
          <div className="p-5">
            <h3 className="text-[17px] font-medium tracking-tight">{t.title}</h3>
            <p className="text-graphite mt-1.5 text-[15px]">{t.text}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
