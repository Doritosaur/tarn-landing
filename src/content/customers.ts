export const RESULTS: [string, string, string][] = [
  ["3.4", "×", "more qualified meetings per rep"],
  ["41", "%", "shorter time to first meeting"],
  ["186", "", "revenue teams in production"],
  ["94", "%", "renew after their first year"],
];

type Case = {
  who: string;
  title: string;
  nums: [string, string][];
  chart: { label: string; before: number; after: number; beforeText: string; afterText: string };
};

export const CASES: Case[] = [
  {
    who: "Halden · Fintech · 180 people",
    title: "Halden doubled its meeting rate without adding a rep.",
    nums: [
      ["2.1×", "meeting rate"],
      ["6 wks", "to full rollout"],
    ],
    chart: {
      label: "Meetings per rep, indexed to 100",
      before: 100,
      after: 210,
      beforeText: "100",
      afterText: "210",
    },
  },
  {
    who: "Quorum · Developer tools · 60 people",
    title: "Quorum found its second market inside its own CRM.",
    nums: [
      ["38%", "of new pipeline from it"],
      ["9 days", "to first win"],
    ],
    chart: {
      label: "Share of new pipeline from the second market",
      before: 4,
      after: 38,
      beforeText: "4%",
      afterText: "38%",
    },
  },
  {
    who: "Ferrous · Industrial software · 420 people",
    title: "Ferrous cut handoff time between sales and success to a day.",
    nums: [
      ["-71%", "handoff time"],
      ["4", "teams on one timeline"],
    ],
    chart: {
      label: "Handoff time, indexed to 100",
      before: 100,
      after: 29,
      beforeText: "100",
      afterText: "29",
    },
  },
  {
    who: "Atlas Row · Real estate tech · 90 people",
    title: "Atlas Row stopped buying lists and started reading signals.",
    nums: [
      ["-$84k", "yearly data spend"],
      ["3.9×", "reply rate"],
    ],
    chart: {
      label: "Reply rate, indexed to 100",
      before: 100,
      after: 390,
      beforeText: "100",
      afterText: "390",
    },
  },
];

export const QUOTES: [string, string, string][] = [
  [
    "Our reps used to start Monday building lists. Now they start with a ranked queue.",
    "Maya Okafor",
    "VP Revenue, Halden",
  ],
  [
    "The explanation next to each score is the whole point. People trust what they can argue with.",
    "Tomás Reyes",
    "Head of Growth, Quorum",
  ],
  [
    "Security signed off in a week because nothing writes without approval.",
    "Ingrid Sol",
    "CISO, Ferrous",
  ],
  [
    "I did not expect the timeline to be the feature we use most. It ended our handoff meetings.",
    "Chidi Eze",
    "Director of CS, Ferrous",
  ],
  [
    "Eleven minutes from connecting to a list I actually recognised as my market.",
    "Rowan Pike",
    "Founder, Atlas Row",
  ],
  [
    "The drafts sound like us because they learned from what we already send.",
    "Aiko Tanaka",
    "SDR lead, Halden",
  ],
];
