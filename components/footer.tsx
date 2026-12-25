import Image from "next/image";
import Link from "next/link";
import { allServices, company } from "@/lib/content";
import { SocialLinks } from "./social";

const companyLinks = [
  { label: "Work", href: "/project/" },
  { label: "About", href: "/about/" },
  { label: "Web development", href: "/web-development/" },
  { label: "App development", href: "/app-development/" },
  { label: "Contact", href: "/contact/" },
];

export function Footer() {
  const year = new Date().getFullYear();
  const linkCls = "text-slate transition-colors hover:text-ink";
  return (
    <footer className="border-t border-line bg-mist">
      <div className="shell grid gap-12 py-16 lg:grid-cols-[1.15fr_1.4fr_0.75fr_1.5fr] lg:gap-10 lg:py-20">
        <div>
          <Link href="/" aria-label={`${company.name} home`} className="inline-block">
            <Image src="/logo.png" alt={company.name} width={905} height={272} className="h-12 w-auto" />
          </Link>
          <p className="mt-5 max-w-xs text-slate">
            Software that drives your digital success. Let&rsquo;s build the future together.
          </p>
          <div className="mt-6">
            <SocialLinks />
          </div>
        </div>

        <nav aria-label="Services">
          <h2 className="text-sm font-semibold text-ink">Services</h2>
          <ul className="mt-4 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
            {allServices.map((s) => (
              <li key={s.slug}>
                <Link href={`/service/#${s.slug}`} className={linkCls}>
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company">
          <h2 className="text-sm font-semibold text-ink">Company</h2>
          <ul className="mt-4 grid gap-y-2.5">
            {companyLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkCls}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold text-ink">Contact</h2>
          <ul className="mt-4 grid gap-y-2.5">
            <li>
              <a href={company.phoneHref} className={linkCls}>
                {company.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${company.email}`} className={`${linkCls} break-words`}>
                {company.email}
              </a>
            </li>
            <li>
              <a href={company.whatsapp} target="_blank" rel="noopener noreferrer" className={linkCls}>
                WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="shell py-6 pr-24 text-sm text-slate">
          &copy; {year} {company.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
