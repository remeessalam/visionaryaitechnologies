import { CallToAction } from "@/components/cta";
import { Hero } from "@/components/hero";
import { WorkMarquee } from "@/components/marquee";
import { LineReveal, Reveal } from "@/components/motion";
import { PdfUtilsSection } from "@/components/pdfutils";
import { PrinciplesSection } from "@/components/principles";
import { ProcessSection } from "@/components/process";
import { ServicesIndex } from "@/components/services-index";
import { Testimonials } from "@/components/testimonials";
import { WorkRail } from "@/components/work-rail";

export default function HomePage() {
  return (
    <>
      <Hero />
      <WorkMarquee />

      <section aria-labelledby="services-heading" className="bg-white">
        <div className="shell section">
          <div className="mb-12 grid gap-6 lg:mb-16 lg:grid-cols-2 lg:items-end lg:gap-20">
            <div id="services-heading">
              <LineReveal lines={["What we build"]} className="heading text-[clamp(2rem,4.6vw,3.75rem)] text-ink" />
            </div>
            <Reveal delay={0.1}>
              <p className="prose-lead">
                Ten services across apps, AI, data and emerging technology, plus a product of our own. Open
                any of them to see what it covers.
              </p>
            </Reveal>
          </div>
          <ServicesIndex />
        </div>
      </section>

      <WorkRail />
      <PdfUtilsSection />
      <ProcessSection />
      <PrinciplesSection />
      <Testimonials />
      <CallToAction />
    </>
  );
}
