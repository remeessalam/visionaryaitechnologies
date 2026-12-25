import type { Metadata } from "next";
import { Button } from "@/components/button";
import { CallToAction } from "@/components/cta";
import { Reveal } from "@/components/motion";
import { PageHero } from "@/components/page-hero";
import { PrinciplesSection } from "@/components/principles";
import { ProcessSection } from "@/components/process";
import { Testimonials } from "@/components/testimonials";

export const metadata: Metadata = {
  title: "About",
  description:
    "Visionary AI Technologies is a mobile app development and IT solutions company based in India, working across apps, AI, blockchain, VR and AR.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        lines={["About us"]}
        lead="A mobile app development and IT solutions company based in India, built around a team of handpicked engineers and designers."
      >
        <Button href="/contact/">Work with us</Button>
        <Button href="/project/" variant="secondary">
          See our work
        </Button>
      </PageHero>

      <section aria-label="Our story" className="bg-white">
        <div className="shell section grid gap-10 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="heading text-[clamp(1.5rem,2.6vw,2.25rem)] !leading-[1.25] text-ink">
              We build mobile apps for Google Play, the App Store and wearables, and we specialize in
              technologies such as blockchain, AI, VR and AR.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="grid gap-5 text-slate">
            <p>
              With years of experience and a team of skilled developers, we are well placed to drive
              innovation in your business and in the wider IT landscape. Our experts are committed to personal
              and professional growth, and we give them the support they need to do excellent work.
            </p>
            <p>
              We foster a motivating environment where people can thrive and reach their professional goals.
              That shows in the results: our reputation is built on delivering high-quality solutions on time
              and within budget, which has helped us form strong, long-term customer relationships.
            </p>
            <p>
              Each project is approached with a personal focus on the customer, so that we find the most
              effective solution. We value our customers and aim to exceed their expectations on every
              project.
            </p>
          </Reveal>
        </div>
      </section>

      <div className="border-t border-line">
        <PrinciplesSection withIntro={false} />
      </div>
      <ProcessSection />
      <Testimonials />
      <CallToAction />
    </>
  );
}
