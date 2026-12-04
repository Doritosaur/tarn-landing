export type Issue = { no: string; title: string; blurb: string; tag: string; date: string };

export const ISSUES: Issue[] = [
  {
    no: "No. 48",
    title: "What 4,000 closed-won deals have in common",
    blurb: "The pattern is rarely the one your ICP describes.",
    tag: "Research",
    date: "Nov 18",
  },
  {
    no: "No. 47",
    title: "Outreach that cites its reason gets replies",
    blurb: "Reason-first messages against templates across 31 teams.",
    tag: "Playbook",
    date: "Nov 04",
  },
  {
    no: "No. 46",
    title: "Why we never write to your CRM without asking",
    blurb: "Trust, defaults and the approve button.",
    tag: "Product",
    date: "Oct 21",
  },
  {
    no: "No. 45",
    title: "A 71-word email that booked a CFO",
    blurb: "Line by line, and what to steal.",
    tag: "Teardown",
    date: "Oct 07",
  },
  {
    no: "No. 44",
    title: "Hiring signals, ranked by how well they predict a buy",
    blurb: "Job posts are noisy. Some roles are not.",
    tag: "Research",
    date: "Sep 23",
  },
  {
    no: "No. 43",
    title: "A weekly review for outbound teams",
    blurb: "Thirty minutes, four questions, one shared doc.",
    tag: "Playbook",
    date: "Sep 09",
  },
  {
    no: "No. 42",
    title: "The follow-up that worked after eleven days of silence",
    blurb: "Short, specific, and a little funny.",
    tag: "Teardown",
    date: "Aug 26",
  },
  {
    no: "No. 41",
    title: "Shipped: shared account timelines",
    blurb: "Everyone on the account, one history.",
    tag: "Product",
    date: "Aug 12",
  },
  {
    no: "No. 40",
    title: "How long should a first email be?",
    blurb: "Shorter won, by less than you think.",
    tag: "Research",
    date: "Jul 29",
  },
];

export const TAGS = ["All", "Research", "Playbook", "Product", "Teardown"] as const;
