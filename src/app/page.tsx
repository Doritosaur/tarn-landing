import { CtaBanner } from "@/components/cta-banner";
import { Faq, HOME_FAQ } from "@/components/faq";
import { Features } from "@/components/features";
import { Hero } from "@/components/hero";
import { How } from "@/components/how";
import { LiveStats } from "@/components/live-stats";
import { Newsletter } from "@/components/newsletter";
import { Integrations, Logos, Quote } from "@/components/proof";

export default function Home() {
  return (
    <>
      <Hero />
      <LiveStats />
      <Logos />
      <Features />
      <How />
      <Integrations />
      <Quote />
      <Newsletter />
      <Faq items={HOME_FAQ} />
      <CtaBanner
        title={
          <>
            Your next best customer
            <br />
            is already in the data.
          </>
        }
        cta="Get early access"
      />
    </>
  );
}
