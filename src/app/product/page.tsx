import type { Metadata } from "next";

import { SectionHead, Values } from "@/components/blocks";
import { DraftCard } from "@/components/cards";
import { CtaBanner } from "@/components/cta-banner";
import { AccountTimeline } from "@/components/graphics/account-timeline";
import { ScoreBreakdown } from "@/components/graphics/score-breakdown";
import { SignalStream } from "@/components/graphics/signal-stream";
import { Band, PageHead } from "@/components/page-head";
import { Integrations } from "@/components/proof";
import { Split } from "@/components/split";

export const metadata: Metadata = {
  title: "Product",
  description:
    "Account discovery, live buying signals, reasoned outreach and one timeline for every account.",
};

const SECURITY: [string, string][] = [
  ["Read-first access", "Starts read-only. Writes need an explicit approval."],
  ["Your data stays yours", "Never used to train models for other customers."],
  ["SOC 2 Type II", "Audited yearly. Report available under NDA."],
  ["Full audit log", "Every read, draft and send, exportable on request."],
];

export default function ProductPage() {
  return (
    <>
      <PageHead
        pill="Product overview"
        title="Four tools, one motion."
        sub="Discovery, signals, outreach and account history share one model of your customer. Each step makes the next one better."
      />
      <Band field="mountains" cell={2} contrast={1.45} animate />
      <Split
        id="discovery"
        title="Discovery that learns from your wins."
        text="Point it at your CRM. It studies what your fastest-closing customers share, then scores every company in your market against that pattern."
        bullets={[
          "Scores 2.1M companies, refreshed daily",
          "Every score shows the reasons behind it",
          "Exclude, pin or reweight any attribute",
        ]}
      >
        <ScoreBreakdown />
      </Split>
      <Split
        id="signals"
        reverse
        title="Signals that say why now."
        text="A good account is only useful at the right moment. Watch for the events that usually come before a purchase and route them to the right owner."
        bullets={[
          "Hiring, funding, launches, leadership changes",
          "Website visits matched to accounts, not people",
          "Alerts in Slack or email, once per account per day",
        ]}
      >
        <SignalStream />
      </Split>
      <Split
        id="outreach"
        title="Outreach that shows its work."
        text="Each draft names the signal it came from and explains why this person, now. You read it, change it, and decide when it goes."
        bullets={[
          "Drafts in your voice, learned from your sent mail",
          "Approve one by one or approve a rule",
          "Replies handled in your own inbox",
        ]}
      >
        <DraftCard />
      </Split>
      <Split
        id="timeline"
        reverse
        title="One timeline per account."
        text="Signals, emails, calls and notes sit in one place. Anyone on the team can see what happened and what is next."
        bullets={[
          "Syncs both ways with your CRM",
          "Call notes added automatically",
          "Handoffs without a recap meeting",
        ]}
      >
        <AccountTimeline />
      </Split>
      <Integrations
        title="Plays well with your stack."
        text="Two-way sync with the systems your team already trusts."
      />
      <section id="security" className="border-line scroll-mt-16 border-t">
        <SectionHead title="Built so security can say yes." />
        <Values items={SECURITY} className="mt-9" />
      </section>
      <CtaBanner title="See it on your own pipeline." field="arcs" contrast={1.7} />
    </>
  );
}
