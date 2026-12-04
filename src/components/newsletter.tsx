"use client";

import type { FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SITE } from "@/lib/site";
import { useLeads } from "@/store/leads";

import { IssueList } from "./archive";
import { Dither } from "./dither";

export function SubscribeForm({ id = "nl" }: { id?: string }) {
  const { status, submit } = useLeads();
  const state = status.newsletter;

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void submit("newsletter", { email: String(new FormData(e.currentTarget).get("email")) });
  };

  if (state === "done") {
    return (
      <p role="status" className="text-azure-2 text-sm">
        You are on the list. Check your inbox to confirm.
      </p>
    );
  }
  return (
    <>
      <form onSubmit={onSubmit} className="flex w-full max-w-md gap-2">
        <label htmlFor={id} className="sr-only">
          Email
        </label>
        <Input
          id={id}
          name="email"
          type="email"
          required
          placeholder="you@company.com"
          className="h-11"
        />
        <Button
          type="submit"
          size="lg"
          disabled={state === "sending"}
          className="hover:bg-azure h-11 px-5"
        >
          {state === "sending" ? "Sending" : "Subscribe"}
        </Button>
      </form>
      {state === "error" && (
        <p role="alert" className="text-destructive text-sm">
          Enter a valid email and try again.
        </p>
      )}
    </>
  );
}

/** Newsletter teaser on the home page: pitch, form and the latest three issues. */
export function Newsletter() {
  return (
    <>
      <section id="newsletter" className="border-line grid scroll-mt-16 border-t md:grid-cols-2">
        <div className="border-line flex flex-col justify-center gap-3.5 p-[clamp(28px,4vw,52px)] md:border-r">
          <h2 className="display text-[clamp(22px,2.8vw,30px)] leading-tight">
            The Quiet Half, our newsletter on selling better.
          </h2>
          <p className="text-graphite">
            One chart, one play and one teardown every other Thursday. Six minutes, written by the
            people building {SITE.name}.
          </p>
          <SubscribeForm />
          <p className="text-graphite text-[13px]">11,800 readers. Unsubscribe in one click.</p>
        </div>
        <Dither
          field="waves"
          cell={3}
          contrast={1.7}
          ink="azure"
          className="border-line min-h-[340px] border-t md:border-t-0"
        />
      </section>
      <IssueList limit={3} />
    </>
  );
}
