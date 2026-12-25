import type { Metadata } from "next";
import { Button } from "@/components/button";
import { CallToAction } from "@/components/cta";
import { MobilePlatforms } from "@/components/mobile-platforms";
import { PageHero } from "@/components/page-hero";
import { PdfUtilsSection } from "@/components/pdfutils";
import { ProcessSection } from "@/components/process";
import { ServicesIndex } from "@/components/services-index";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Mobile and web app development, game development, audio and visual AI, chatbots, data analytics, data engineering, blockchain, AR and VR, and our on-premise PDFUtils product.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        lines={["Services"]}
        lead="We take products from the first requirement to long-term maintenance. Here is everything we build, grouped by the kind of problem it solves."
      >
        <Button href="/contact/">Start a project</Button>
      </PageHero>

      <section aria-label="All services" className="bg-white">
        <div className="shell section">
          <ServicesIndex />
        </div>
      </section>

      <MobilePlatforms />
      <PdfUtilsSection />
      <ProcessSection />
      <div className="bg-white pt-[clamp(4.5rem,10vw,9rem)]">
        <CallToAction />
      </div>
    </>
  );
}
