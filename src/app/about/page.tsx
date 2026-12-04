import type { Metadata } from "next";

import { SectionHead, Values } from "@/components/blocks";
import { CtaBanner } from "@/components/cta-banner";
import { Band, PageHead } from "@/components/page-head";
import { Tiles } from "@/components/tiles";
import { HISTORY, ROLES, TEAM, VALUES } from "@/content/about";

export const metadata: Metadata = {
  title: "About",
  description: "Why we are building Tarn, the team behind it, and the open roles.",
};

function History() {
  return (
    <ol className="border-line mt-9 border-t">
      {HISTORY.map(([date, title, text]) => (
        <li
          key={date}
          className="pad border-line grid gap-1 border-b py-6 md:grid-cols-[160px_1fr] md:gap-6"
        >
          <time className="text-azure font-mono text-sm">{date}</time>
          <div>
            <b className="text-[17px] font-medium tracking-tight">{title}</b>
            <p className="text-graphite mt-1 max-w-[520px] text-[15px]">{text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function Roles() {
  return (
    <ul className="border-line mt-9 border-t">
      {ROLES.map(([title, team, where]) => (
        <li key={title} className="border-line hover:bg-azure-tint border-b transition-colors">
          <a
            href="/demo"
            className="pad grid items-baseline gap-x-5 gap-y-1 py-5 md:grid-cols-[1fr_140px_160px]"
          >
            <b className="font-medium">{title}</b>
            <span className="text-graphite text-sm">{team}</span>
            <span className="text-graphite text-sm">{where}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHead pill="$23M raised · Series A" title="We are building the quiet half of selling." />
      <Band field="clouds" contrast={1.5} animate className="h-[clamp(180px,24vw,280px)]" />
      <section className="pad border-line border-t py-[clamp(48px,7vw,88px)]">
        <p className="display text-graphite max-w-[820px] text-[clamp(20px,2.8vw,30px)] leading-snug tracking-[-0.035em]">
          Most sales time disappears into finding who to talk to and remembering what was said.{" "}
          <em className="text-ink not-italic">
            We take that work off people so they can do the part only people can: talk to customers.
          </em>
        </p>
      </section>
      <Values items={VALUES} />
      <section className="border-line border-t">
        <SectionHead title="How we got here." />
        <History />
      </section>
      <section className="border-line border-t">
        <SectionHead title="The team." />
        <Tiles
          square
          items={TEAM.map((p) => ({
            title: p.name,
            text: p.role,
            field: p.field,
            ink: p.ink,
            contrast: p.contrast,
          }))}
        />
      </section>
      <section id="careers" className="border-line scroll-mt-16 border-t">
        <SectionHead
          title="Open roles."
          text="Remote-friendly, with hubs in New York and Berlin."
        />
        <Roles />
      </section>
      <CtaBanner
        title="Come build it with us."
        cta="See open roles"
        href="#careers"
        field="mountains"
        cell={2}
        contrast={1.45}
        animate
      />
    </>
  );
}
