import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/mona-sans/wdth.css";
import "./globals.css";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { MotionProvider } from "@/components/motion";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { company } from "@/lib/content";

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: {
    default: `${company.name} | Mobile apps, web platforms, AI and data`,
    template: `%s | ${company.name}`,
  },
  description: company.description,
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    siteName: company.name,
    title: company.name,
    description: company.description,
    url: company.url,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: company.name }],
  },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export const viewport: Viewport = { themeColor: "#ffffff" };

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: company.name,
  url: company.url,
  logo: `${company.url}/logo.png`,
  description: company.description,
  email: company.email,
  telephone: company.phone,
  sameAs: Object.values(company.social),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        {/* Without JavaScript nothing animates in, so show everything as-is. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-white"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <WhatsAppButton />
        </MotionProvider>
      </body>
    </html>
  );
}
