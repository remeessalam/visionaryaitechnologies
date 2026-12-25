import type { Metadata } from "next";
import { CallToAction } from "@/components/cta";
import { PageHero } from "@/components/page-hero";
import { Testimonials } from "@/components/testimonials";
import { WorkGrid } from "@/components/work-grid";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Web platforms and mobile apps built by Visionary AI Technologies, including PartEx, OCXEE, Leaderbridge, Gigzio, Glowsy and FE Finance.",
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        lines={["Work"]}
        lead="Web platforms and mobile apps we have designed and built for clients in finance, education, recruitment, healthcare, retail and logistics."
      />
      <section aria-label="Projects" className="bg-white">
        <div className="shell section">
          <WorkGrid />
        </div>
      </section>
      <Testimonials />
      <CallToAction />
    </>
  );
}
