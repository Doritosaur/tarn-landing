import type { Metadata } from "next";

import { SectionHead } from "@/components/blocks";
import { CtaBanner } from "@/components/cta-banner";
import { Gantt } from "@/components/graphics/gantt";
import { HeatGrid } from "@/components/graphics/heat-grid";
import { SyncRules } from "@/components/graphics/sync-rules";
import { Band, PageHead } from "@/components/page-head";
import { Split } from "@/components/split";
import { Tiles } from "@/components/tiles";

export const metadata: Metadata = {
  title: "Solutions",
  description: "Tarn for sales teams, revenue operations and founders, from startup to enterprise.",
};

const SEGMENTS = [
  {
    title: "Startups",
    text: "Under 50 people. Start on Team, one CRM, live in an afternoon. Half off for the first year.",
    field: "blob",
    ink: "azure",
  },
  {
    title: "Mid-market",
    text: "50 to 1,000 people. Scale plan with live signals, Slack alerts and shared timelines.",
    field: "rings",
    contrast: 2,
  },
  {
    title: "Enterprise",
    text: "SSO, audit log, EU or US data residency and a named onboarding lead.",
    field: "topo",
    contrast: 2.4,
  },
] as const;

export default function SolutionsPage() {
  return (
    <>
      <PageHead
        title="Built for whoever owns revenue."
        sub="The same system, set up three ways. Pick the one that matches how your team works today."
      />
      <Band field="steps" contrast={1.6} />
      <Split
        id="sales"
        title="Sales teams: a ranked queue every Monday."
        text="Reps open one list, sorted by fit and timing, with the reason beside each account. No list building, no guessing who to call first."
        bullets={[
          "Accounts assigned by territory or round-robin",
          "Drafts waiting for review, not a blank page",
          "Replies and booked calls on the account timeline",
        ]}
      >
        <HeatGrid />
      </Split>
      <Split
        id="revops"
        reverse
        title="Revenue operations: fewer tools, cleaner data."
        text="Retire the enrichment tool, the sequencer and the spreadsheet. One system writes back to your CRM, and only after someone approves."
        bullets={[
          "Field mapping once, with a dry-run before any write",
          "Audit log of every read, draft and send",
          "Rules for send limits, quiet hours and exclusions",
        ]}
      >
        <SyncRules />
      </Split>
      <Split
        id="founders"
        title="Founders: your first outbound motion, in a day."
        text="You do not need a sales ops hire to start. Connect your CRM, pick your best customers, and get a list and drafts you can send tonight."
        bullets={[
          "Works from as few as ten closed deals",
          "Free viewers for advisors and investors",
          "Startup pricing for teams under ten",
        ]}
      >
        <Gantt />
      </Split>
      <section id="segments" className="border-line scroll-mt-16 border-t">
        <SectionHead title="By company stage." />
        <Tiles items={[...SEGMENTS]} />
      </section>
      <CtaBanner
        title="Tell us how your team works."
        field="mountains"
        cell={2}
        contrast={1.45}
        animate
      />
    </>
  );
}
