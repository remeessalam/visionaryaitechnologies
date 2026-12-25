"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { serviceGroups, type Service, type ServiceGroup } from "@/lib/content";
import { EASE } from "./motion";
import { ServiceIcon } from "./service-icon";

type Props = {
  groups?: ServiceGroup[];
  /** Slug of the row that starts open. */
  initial?: string | null;
};

/** The services, grouped by family. One row is open at a time. */
export function ServicesIndex({ groups = serviceGroups, initial = "mobile-apps" }: Props) {
  const [open, setOpen] = useState<string | null>(initial);

  // Links such as /service/#chatbots open the matching row.
  useEffect(() => {
    const fromHash = () => {
      const slug = window.location.hash.slice(1);
      if (slug && groups.some((g) => g.services.some((s) => s.slug === slug))) setOpen(slug);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [groups]);

  return (
    <div className="border-t border-ink/15">
      {groups.map((group) => (
        <div key={group.name} className="grid border-b border-ink/15 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-x-10">
          <p className="pt-6 text-[0.9375rem] font-medium text-brand lg:pt-9">{group.name}</p>
          <ul className="py-2 lg:py-3">
            {group.services.map((service) => (
              <Row
                key={service.slug}
                service={service}
                open={open === service.slug}
                onToggle={() => setOpen(open === service.slug ? null : service.slug)}
              />
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function Row({ service, open, onToggle }: { service: Service; open: boolean; onToggle: () => void }) {
  const panelId = `${service.slug}-panel`;
  return (
    <li id={service.slug} className="scroll-mt-28 border-t border-line first:border-t-0">
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={panelId}
          className="group flex w-full items-center gap-4 py-4 text-left sm:gap-5 lg:py-5"
        >
          <span
            className={`grid size-11 shrink-0 place-items-center rounded-xl transition-colors duration-300 ${
              open ? "bg-ink text-white" : "bg-mist text-brand group-hover:bg-ink group-hover:text-white"
            }`}
          >
            <ServiceIcon name={service.icon} className="size-5" />
          </span>
          <span className="heading flex-1 text-[clamp(1.3rem,2.3vw,2rem)] text-ink transition-transform duration-500 ease-expo group-hover:translate-x-1.5">
            {service.title}
          </span>
          <motion.span
            aria-hidden
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="grid size-9 shrink-0 place-items-center rounded-full border border-line text-slate transition-colors group-hover:border-ink group-hover:text-ink"
          >
            <Plus className="size-4" />
          </motion.span>
        </button>
      </h3>
      <motion.div
        id={panelId}
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.55, ease: EASE }}
        className="overflow-hidden"
        inert={!open}
      >
        <div className="flex flex-col gap-5 pb-7 sm:pl-16 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <div className="max-w-2xl">
            <p className="text-lg leading-snug text-ink">{service.summary}</p>
            <p className="mt-2 text-slate">{service.detail}</p>
          </div>
          <Link
            href={`/contact/?service=${service.slug}`}
            className="shrink-0 self-start rounded-full border border-line px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white lg:self-auto"
          >
            Discuss a project
          </Link>
        </div>
      </motion.div>
    </li>
  );
}
