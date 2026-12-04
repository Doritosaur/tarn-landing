"use client";

import { motion } from "motion/react";
import { useState } from "react";

import { InfoCard } from "../infographics";

type Rule = { id: string; title: string; detail: string; on: boolean };

const RULES: Rule[] = [
  {
    id: "write",
    title: "Write new contacts to Salesforce",
    detail: "Requires approval · 214 pending",
    on: true,
  },
  { id: "quiet", title: "Quiet hours", detail: "No sends 18:00 to 08:00 local time", on: true },
  { id: "limit", title: "Daily send limit", detail: "200 per seat", on: true },
  {
    id: "auto",
    title: "Send approved drafts automatically",
    detail: "Only drafts a rule has approved",
    on: false,
  },
];

function Switch({ on, label, onToggle }: { on: boolean; label: string; onToggle: () => void }) {
  return (
    <button
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={onToggle}
      className={`flex h-6 w-11 flex-none items-center border p-0.5 transition-colors ${on ? "border-azure bg-azure justify-end" : "border-line bg-paper-2 justify-start"}`}
    >
      <motion.i
        layout
        transition={{ type: "spring", stiffness: 500, damping: 34 }}
        className={`size-4 ${on ? "bg-white" : "bg-ink/60"}`}
      />
    </button>
  );
}

/** Rules you can flip. The count under the title tracks how many are on. */
export function SyncRules() {
  const [rules, setRules] = useState(RULES);
  const active = rules.filter((r) => r.on).length;
  const toggle = (id: string) =>
    setRules((rs) => rs.map((r) => (r.id === id ? { ...r, on: !r.on } : r)));

  return (
    <InfoCard title="Sync rules" note={`${active} of ${rules.length} on`}>
      <ul>
        {rules.map((r, i) => (
          <motion.li
            key={r.id}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.08 }}
            className="border-line flex items-center gap-4 border-b py-4 last:border-b-0"
          >
            <div className="min-w-0 flex-1">
              <b className="block text-[14.5px] font-medium">{r.title}</b>
              <span className="text-graphite text-[13px]">{r.detail}</span>
            </div>
            <Switch on={r.on} label={r.title} onToggle={() => toggle(r.id)} />
          </motion.li>
        ))}
      </ul>
    </InfoCard>
  );
}
