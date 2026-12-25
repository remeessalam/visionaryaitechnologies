import type { Metadata } from "next";
import { Mail, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/motion";
import { PageHero } from "@/components/page-hero";
import { SocialLinks, WhatsAppIcon } from "@/components/social";
import { company } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Tell Visionary AI Technologies about your project by form, email, phone or WhatsApp.",
};

const channels = [
  { label: "Phone", value: company.phone, href: company.phoneHref, Icon: Phone, external: false },
  { label: "Email", value: company.email, href: `mailto:${company.email}`, Icon: Mail, external: false },
  { label: "WhatsApp", value: "Chat with us", href: company.whatsapp, Icon: WhatsAppIcon, external: true },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        lines={["Let's talk about", "your project."]}
        lead="Bring your idea and we will bring the development expertise. Use the form, or reach us directly on any of the channels below."
      />
      <section aria-label="Contact details and form" className="bg-white">
        <div className="shell section grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <ul className="grid gap-3">
              {channels.map(({ label, value, href, Icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center gap-4 rounded-2xl border border-line p-4 transition-colors duration-300 hover:border-ink"
                  >
                    <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-mist text-brand transition-colors duration-300 group-hover:bg-ink group-hover:text-white">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm text-slate">{label}</span>
                      <span className="block break-words font-medium text-ink">{value}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-9">
              <p className="mb-3 text-sm text-slate">Follow our work</p>
              <SocialLinks />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="heading mb-7 text-[clamp(1.5rem,2.4vw,2rem)] text-ink">Send us a message</h2>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
