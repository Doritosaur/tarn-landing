import { InfoCard } from "./infographics";

export function DraftCard() {
  return (
    <InfoCard title="Draft for Dana Whitfield" note="Waiting for your approval">
      <p className="pt-2 text-[15px] leading-relaxed">
        Hi Dana,{" "}
        <mark className="bg-azure-tint text-azure-2">congrats on joining Tessera as VP Sales</mark>.
        Teams that bring in a new sales lead in their first year often rebuild how they pick
        accounts. We help with that part.
      </p>
      <p className="border-azure-line text-graphite-2 mt-4 border bg-[#f7faff] px-3.5 py-3 text-[13px]">
        Why this draft: new VP Sales (signal), 120-person developer-tools company (matches 4 of your
        last 6 wins).
      </p>
    </InfoCard>
  );
}
