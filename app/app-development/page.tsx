import type { Metadata } from "next";
import { CallToAction } from "@/components/cta";
import { LandingPage } from "@/components/landing";
import { MobilePlatforms } from "@/components/mobile-platforms";

export const metadata: Metadata = {
  title: "Mobile app development",
  description:
    "Mobile app development from Visionary AI Technologies for Android and iOS, using native and cross-platform technologies including Kotlin, Swift, Flutter and React Native.",
};

export default function AppDevelopmentPage() {
  return (
    <>
      <LandingPage
        kind="app"
        lines={["Mobile apps,", "from first sketch", "to app store."]}
        lead="Our developers have partnered with startups, mid-sized businesses and enterprises to deliver custom apps for clients worldwide, from straightforward mobile apps to advanced IoT-based applications."
        workTitle="Apps we have built"
      >
        <MobilePlatforms />
      </LandingPage>
      <CallToAction />
    </>
  );
}
