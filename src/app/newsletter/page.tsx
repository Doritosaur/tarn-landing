import type { Metadata } from "next";
import Link from "next/link";

import { Archive } from "@/components/archive";
import { Metrics, SectionHead, Values, Wall } from "@/components/blocks";
import { CtaBanner } from "@/components/cta-banner";
import { Dither } from "@/components/dither";
import { SubscribeForm } from "@/components/newsletter";
import { Band, PageHead } from "@/components/page-head";

export const metadata: Metadata = {
  title: "The Quiet Half",
  description: "The Quiet Half: a six-minute newsletter on selling better, every other Thursday.",
};

const READERSHIP: [string, string, string][] = [
  ["11.8", "k", "readers across 2,300 companies"],
  ["58", "%", "average open rate"],
  ["6", " min", "average read time"],
  ["48", "", "issues since March 2024"],
];

const PARTS: [string, string][] = [
  [
    "One chart",
    "A finding from our data on how deals actually start and close, with the method shown.",
  ],
  ["One play", "A specific thing to try this week, small enough to run before Friday."],
  ["One teardown", "A real message that earned a reply, taken apart line by line."],
];

const QUOTES: [string, string, string][] = [
  [
    "The only newsletter I read before my Monday pipeline review.",
    "Rowan Pike",
    "Founder, Atlas Row",
  ],
  [
    "Every issue has one thing I can try by Friday. That is rare.",
    "Aiko Tanaka",
    "SDR lead, Halden",
  ],
  [
    "The charts come with the method. I forward them to my CFO without editing.",
    "Tomás Reyes",
    "Head of Growth, Quorum",
  ],
];

const BARS = [30, 38, 44, 62, 78, 92];

function LatestIssue() {
  return (
    <article className="border-line grid border-t md:grid-cols-2">
      <Dither
        field="topo"
        ink="azure"
        contrast={2.4}
        className="border-line min-h-[300px] md:border-r"
      />
      <div className="flex flex-col items-start justify-center gap-3.5 p-[clamp(28px,4vw,52px)]">
        <span className="border-azure-line bg-azure-tint text-azure-2 border px-2 py-0.5 text-xs">
          Latest · No. 48
        </span>
        <h2 className="display text-[clamp(22px,2.8vw,30px)] leading-tight">
          What 4,000 closed-won deals have in common
        </h2>
        <p className="text-graphite">
          The pattern is rarely the one your ideal customer profile describes. A look at the
          attributes that predict a fast close, and the ones that only look like they do.
        </p>
        <span className="text-graphite text-sm">Nov 18, 2026 · 9 min read</span>
        <Link
          href="#archive"
          className="border-line hover:border-azure hover:text-azure-2 border px-[18px] py-2.5 text-[15px] transition-colors"
        >
          Read the issue
        </Link>
      </div>
    </article>
  );
}

function InboxPreview() {
  return (
    <section className="pad border-line bg-paper-2 border-t py-[clamp(28px,5vw,56px)]">
      <div className="border-line bg-paper mx-auto max-w-[760px] border">
        <div className="border-line text-graphite flex justify-between border-b px-5 py-3 text-[13px]">
          <span>The Quiet Half</span>
          <span>Thu, Nov 18</span>
        </div>
        <div className="grid gap-6 p-[clamp(20px,4vw,36px)]">
          <h3 className="display text-[clamp(20px,2.6vw,26px)] leading-snug">
            Fast closers share two things. Neither is company size.
          </h3>
          <div className="grid gap-2 sm:grid-cols-[110px_1fr]">
            <b className="text-azure font-mono text-[13px] font-medium">The chart</b>
            <div>
              <p className="text-[15px]">
                Median days to close by the number of stakeholders involved in the first call.
              </p>
              <div aria-hidden className="mt-4 flex h-24 items-end gap-2">
                {BARS.map((h, i) => (
                  <i
                    key={h}
                    style={{ height: `${h}%` }}
                    className={`flex-1 ${i < 2 ? "bg-azure" : "bg-ink/80"}`}
                  />
                ))}
              </div>
            </div>
          </div>
          <div className="grid gap-2 sm:grid-cols-[110px_1fr]">
            <b className="text-azure font-mono text-[13px] font-medium">The play</b>
            <p className="text-[15px]">
              Ask one extra question on every first call: &ldquo;Who else will care about
              this?&rdquo; Log the answer as a contact before you hang up.
            </p>
          </div>
          <div className="grid gap-2 sm:grid-cols-[110px_1fr]">
            <b className="text-azure font-mono text-[13px] font-medium">The teardown</b>
            <p className="text-[15px]">
              A 71-word email that booked a meeting with a CFO. Why the first sentence did most of
              the work.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function NewsletterPage() {
  return (
    <>
      <PageHead
        center
        pill="Every other Thursday · 11,800 readers"
        title={
          <>
            <span className="block">The Quiet Half</span>
            <span className="dots block">a newsletter on selling better.</span>
          </>
        }
        sub="One chart from our data, one play you can run this week, and one teardown of an outreach message that worked. Six minutes, no filler."
      >
        <div className="mt-8 flex flex-col items-center gap-3">
          <SubscribeForm />
          <p className="text-graphite text-[13px]">Free. Unsubscribe in one click.</p>
        </div>
      </PageHead>
      <Band field="clouds" contrast={1.5} animate />
      <Metrics items={READERSHIP} label="Readership" />
      <Values items={PARTS} />
      <LatestIssue />
      <InboxPreview />
      <section id="archive" className="border-line scroll-mt-16 border-t">
        <SectionHead
          title="The archive."
          text="Every issue is free to read. New ones land every other Thursday."
        />
        <Archive />
      </section>
      <section className="border-line border-t">
        <Wall items={QUOTES} />
      </section>
      <CtaBanner
        title={
          <>
            Six minutes,
            <br />
            every other Thursday.
          </>
        }
        cta="Subscribe"
        href="/newsletter#nl"
        field="arcs"
        contrast={1.7}
        className="h-[clamp(320px,38vw,420px)]"
      />
    </>
  );
}
