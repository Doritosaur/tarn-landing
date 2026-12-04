"use client";

import { useState } from "react";

import { ISSUES, TAGS } from "@/content/issues";
import { cn } from "@/lib/utils";

/** Issue rows, shared by the home teaser and the archive. */
export function IssueList({ tag = "All", limit }: { tag?: string; limit?: number }) {
  const rows = ISSUES.filter((i) => tag === "All" || i.tag === tag).slice(0, limit);
  return (
    <ul>
      {rows.map((i) => (
        <li key={i.no} className="border-line hover:bg-azure-tint border-t transition-colors">
          <div className="pad grid items-baseline gap-x-5 gap-y-1 py-5 md:grid-cols-[120px_1fr_110px_80px]">
            <time className="text-graphite text-sm">{i.no}</time>
            <b className="text-[16.5px] font-medium tracking-tight">
              {i.title}
              <small className="text-graphite block text-sm font-normal">{i.blurb}</small>
            </b>
            <span className="text-graphite text-sm">{i.tag}</span>
            <span className="text-graphite text-sm">{i.date}</span>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Archive with a category filter. */
export function Archive() {
  const [tag, setTag] = useState<string>("All");
  return (
    <>
      <div role="group" aria-label="Filter issues" className="pad mt-7 flex flex-wrap gap-2">
        {TAGS.map((t) => (
          <button
            key={t}
            aria-pressed={tag === t}
            onClick={() => setTag(t)}
            className={cn(
              "border px-3.5 py-1.5 text-sm transition-colors",
              tag === t
                ? "border-ink bg-ink text-white"
                : "border-line text-graphite-2 hover:border-azure",
            )}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="mt-7">
        <IssueList tag={tag} />
      </div>
    </>
  );
}
