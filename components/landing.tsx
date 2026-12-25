import type { ReactNode } from "react";
import { ContactForm } from "./contact-form";
import { LineReveal, Reveal } from "./motion";
import { PrinciplesSection } from "./principles";
import { ProcessSection } from "./process";
import { Testimonials } from "./testimonials";
import { WorkGrid } from "./work-grid";

type Props = {
  lines: string[];
  lead: string;
  kind: "web" | "app";
  workTitle: string;
  children?: ReactNode;
};

/** Shared layout for the web-development and app-development campaign pages. */
export function LandingPage({ lines, lead, kind, workTitle, children }: Props) {
  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-line pt-[4.75rem]">
        <div
          aria-hidden
          className="absolute -left-40 -top-32 -z-10 size-[44rem] rounded-full bg-[radial-gradient(closest-side,rgb(20_161_230/0.13),transparent)]"
        />
        <div className="shell grid gap-12 pb-16 pt-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-16 lg:pb-24 lg:pt-20">
          <div>
            <LineReveal as="h1" onMount delay={0.1} lines={lines} className="display text-[clamp(2.4rem,5.6vw,4.75rem)] text-ink" />
            <Reveal delay={0.4} y={16}>
              <p className="prose-lead mt-7">{lead}</p>
            </Reveal>
          </div>
          <Reveal delay={0.3} y={20}>
            <div id="enquire" className="scroll-mt-28 rounded-[1.75rem] border border-line bg-white p-6 shadow-[0_40px_80px_-50px_rgb(13_31_69/0.45)] sm:p-8">
              <h2 className="heading mb-6 text-2xl text-ink">Tell us about your project</h2>
              <ContactForm compact />
            </div>
          </Reveal>
        </div>
      </section>

      {children}
      <ProcessSection />

      <section aria-labelledby="landing-work" className="bg-white">
        <div className="shell section">
          <div id="landing-work" className="mb-12">
            <LineReveal lines={[workTitle]} className="heading text-[clamp(2rem,4.2vw,3.5rem)] text-ink" />
          </div>
          <WorkGrid only={kind} />
        </div>
      </section>

      <div className="border-t border-line">
        <PrinciplesSection withIntro={false} />
      </div>
      <Testimonials />
    </>
  );
}
