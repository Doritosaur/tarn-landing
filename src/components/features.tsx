import { SITE } from "@/lib/site";

import { Quadrant } from "./graphics/quadrant";
import { EngagementChart, RankBars } from "./infographics";
import { Split } from "./split";

export function Features() {
  return (
    <section>
      <div className="pad pt-[clamp(56px,8vw,96px)] pb-[clamp(40px,6vw,72px)] text-center">
        <h2 className="display mx-auto max-w-[640px] text-[clamp(26px,3.8vw,40px)]">
          One system for the whole motion, from first account to signed deal.
        </h2>
        <p className="text-graphite mx-auto mt-4 max-w-[500px]">
          Replace the lists, sequencers and dashboards your team stitches together today.
        </p>
      </div>
      <Split
        id="discovery"
        title="Find the accounts that look like your wins."
        text={`${SITE.name} studies your closed-won deals and scores every company in your market against them. Each score comes with its reasons.`}
        bullets={[
          "2.1M companies scored, refreshed daily",
          "Exclude, pin or reweight any attribute",
          "Ranked lists in about eleven minutes",
        ]}
      >
        <RankBars />
      </Split>
      <Split
        id="signals"
        reverse
        title="Reach out with a reason."
        text="A signal tells you why now: a hire, a launch, a funding round. Accounts that fit well and have a fresh signal land in the top right. Start there, and every draft names the signal it came from."
        bullets={[
          "Hiring, funding and leadership changes within the hour",
          "Drafts in your voice, with the reason shown",
          "You approve before anything is sent",
        ]}
      >
        <Quadrant />
      </Split>
      <Split
        id="timeline"
        title="See the whole account, start to finish."
        text="Signals, emails, replies and calls land on one timeline, so anyone on the team can see what happened and what comes next."
        bullets={[
          "Syncs both ways with your CRM",
          "Call notes added automatically",
          "Handoffs without a recap meeting",
        ]}
      >
        <EngagementChart />
      </Split>
    </section>
  );
}
