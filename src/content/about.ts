import type { Ink } from "@/components/dither";
import type { FieldName } from "@/lib/dither/fields";

export const VALUES: [string, string][] = [
  ["Show the reason", "A score without an explanation is a guess. We always show our work."],
  [
    "Ask before acting",
    "Software proposes, people decide. Approval is the default, not an upsell.",
  ],
  ["Stay small and sharp", "Fewer features that work beat a long list that half work."],
  ["Write plainly", "In the product, in emails, in docs. If it needs a glossary, rewrite it."],
];

export const HISTORY: [string, string, string][] = [
  [
    "Mar 2024",
    "Started in a spare room",
    "Three founders, one spreadsheet of closed-won deals and a hunch about patterns.",
  ],
  [
    "Jan 2025",
    "First ten customers",
    "Private beta with revenue teams who sent us honest, long emails.",
  ],
  [
    "Sep 2025",
    "SOC 2 Type II",
    "Completed before general availability, because enterprise asked and we agreed.",
  ],
  ["Nov 2026", "$23M Series A", "To bring live signals to every plan and open a Europe office."],
];

type Person = { name: string; role: string; field: FieldName; ink?: Ink; contrast: number };

export const TEAM: Person[] = [
  { name: "Aarav Mehta", role: "Co-founder, CEO", field: "sphere", contrast: 1.5 },
  { name: "Selin Aydin", role: "Co-founder, CTO", field: "blob", ink: "azure", contrast: 1.6 },
  { name: "Marcus Bell", role: "Co-founder, Design", field: "topo", contrast: 2.2 },
  { name: "Noor Haddad", role: "Head of Revenue", field: "rings", contrast: 2 },
  { name: "Elif Kaya", role: "Engineering", field: "waves", contrast: 1.7 },
  { name: "Jonas Weber", role: "Machine learning", field: "arcs", ink: "azure", contrast: 1.7 },
  { name: "Priti Nair", role: "Customer success", field: "steps", contrast: 1.6 },
  { name: "Leo Martin", role: "Security", field: "clouds", contrast: 1.5 },
];

export const ROLES: [string, string, string][] = [
  ["Senior full-stack engineer", "Engineering", "Remote, EU/US"],
  ["Machine learning engineer, ranking", "Engineering", "Berlin"],
  ["Product designer", "Design", "New York"],
  ["Enterprise account executive", "Revenue", "New York"],
  ["Customer success manager", "Customer", "Remote, EU"],
];
