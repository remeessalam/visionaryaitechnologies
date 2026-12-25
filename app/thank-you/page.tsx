import type { Metadata } from "next";
import { Button } from "@/components/button";
import { LineReveal, Reveal } from "@/components/motion";
import { company } from "@/lib/content";

export const metadata: Metadata = {
  title: "Message received",
  robots: { index: false },
};

export default function ThankYouPage() {
  return (
    <section className="relative isolate overflow-hidden pt-[4.75rem]">
      <div
        aria-hidden
        className="absolute left-1/2 top-0 -z-10 size-[44rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(20_161_230/0.16),transparent)]"
      />
      <div className="shell flex min-h-[72svh] flex-col items-start justify-center py-20">
        <LineReveal as="h1" onMount lines={["Thank you.", "Message received."]} className="display text-[clamp(2.6rem,7vw,6rem)] text-ink" />
        <Reveal delay={0.35} y={16}>
          <p className="prose-lead mt-7">
            We have your message and will get back to you as soon as possible. If it is urgent, call{" "}
            <a href={company.phoneHref} className="font-medium text-brand underline underline-offset-4">
              {company.phone}
            </a>
            .
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/">Back to home</Button>
            <Button href="/project/" variant="secondary">
              See our work
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
