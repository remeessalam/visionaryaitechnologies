import type { Metadata } from "next";
import { CallToAction } from "@/components/cta";
import { LandingPage } from "@/components/landing";

export const metadata: Metadata = {
  title: "Web app development",
  description:
    "Custom web application development from Visionary AI Technologies: responsive, secure and scalable web apps built around your business.",
};

export default function WebDevelopmentPage() {
  return (
    <>
      <LandingPage
        kind="web"
        lines={["Web apps shaped", "around your", "business."]}
        lead="Our web app development services are customized to the specific challenges of your business. We use a wide range of current technologies to deliver dependable web applications to clients around the world."
        workTitle="Web platforms we have built"
      />
      <CallToAction />
    </>
  );
}
