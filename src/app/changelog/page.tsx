import type { Metadata } from "next";

import { CtaBanner } from "@/components/cta-banner";
import { ReleaseBars } from "@/components/graphics/release-bars";
import { Band, PageHead } from "@/components/page-head";
import { RELEASES } from "@/content/changelog";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Changelog",
  description: "Every Tarn release in plain words: what shipped, week by week.",
};

export default function ChangelogPage() {
  return (
    <>
      <PageHead
        title="What we shipped."
        sub="Every release, in plain words. New versions land roughly every two weeks."
      />
      <Band field="waves" ink="azure" contrast={1.7} />
      <ReleaseBars />
      <ol>
        {RELEASES.map((r) => (
          <li
            key={r.version}
            className="pad border-line grid gap-4 border-t py-9 md:grid-cols-[180px_1fr] md:gap-8"
          >
            <div>
              <b className="display block text-[36px] tracking-[-0.05em]">{r.version}</b>
              <time className="text-graphite text-sm">{r.date}</time>
            </div>
            <div>
              <h2 className="text-xl font-medium tracking-tight">{r.title}</h2>
              <ul className="mt-4 grid gap-2.5 text-[15px]">
                {r.changes.map((c) => (
                  <li key={c.text} className="flex items-baseline gap-3">
                    <span
                      className={cn(
                        "w-[74px] flex-none border px-2 py-0.5 text-center text-xs",
                        c.kind === "New"
                          ? "border-azure-line bg-azure-tint text-azure-2"
                          : "border-line text-graphite-2",
                      )}
                    >
                      {c.kind}
                    </span>
                    {c.text}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
      <CtaBanner
        title={
          <>
            Get release notes
            <br />
            in your inbox.
          </>
        }
        cta="Subscribe to the newsletter"
        href="/newsletter"
        field="blob"
        contrast={1.6}
        animate
        className="h-[clamp(300px,36vw,400px)]"
      />
    </>
  );
}
