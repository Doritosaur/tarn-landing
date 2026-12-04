export type Change = { kind: "New" | "Improved" | "Fixed"; text: string };
export type Release = { version: string; date: string; title: string; changes: Change[] };

export const RELEASES: Release[] = [
  {
    version: "2.0",
    date: "Nov 18, 2026",
    title: "Live buying signals",
    changes: [
      { kind: "New", text: "Hiring, funding and leadership signals update within the hour" },
      { kind: "New", text: "Website visits matched to accounts by company domain" },
      { kind: "Improved", text: "Score explanations now list the three strongest reasons" },
    ],
  },
  {
    version: "1.9",
    date: "Nov 04, 2026",
    title: "Slack alerts and send rules",
    changes: [
      { kind: "New", text: "Signal alerts in Slack, once per account per day" },
      { kind: "New", text: "Quiet hours and daily send limits per seat" },
      { kind: "Fixed", text: "Duplicate contacts when two CRM records shared a domain" },
    ],
  },
  {
    version: "1.8",
    date: "Oct 21, 2026",
    title: "Approval rules",
    changes: [
      { kind: "New", text: "Approve a rule once instead of every draft" },
      { kind: "Improved", text: "Drafts match your sent-mail voice more closely" },
      { kind: "Improved", text: "CRM sync is twice as fast on large accounts" },
    ],
  },
  {
    version: "1.7",
    date: "Oct 07, 2026",
    title: "Shared timelines",
    changes: [
      { kind: "New", text: "One timeline per account, visible to everyone on it" },
      { kind: "New", text: "Call notes added to the timeline automatically" },
      { kind: "Fixed", text: "Calendar events showing in the wrong time zone" },
    ],
  },
  {
    version: "1.6",
    date: "Sep 23, 2026",
    title: "Audit log",
    changes: [
      { kind: "New", text: "Exportable log of every read, draft and send" },
      { kind: "New", text: "EU data residency for Enterprise" },
      { kind: "Improved", text: "Ranked lists refresh daily instead of weekly" },
    ],
  },
];
