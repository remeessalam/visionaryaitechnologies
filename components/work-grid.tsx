"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { projects, type Project } from "@/lib/content";
import { EASE } from "./motion";
import { ProjectFrame, ProjectMeta } from "./project-frame";

const filters = [
  { id: "all", label: "All work" },
  { id: "web", label: "Web platforms" },
  { id: "app", label: "Mobile apps" },
] as const;

type FilterId = (typeof filters)[number]["id"];

/** Every project, with a filter that reflows the grid. `only` fixes the kind and hides the filter. */
export function WorkGrid({ only }: { only?: Project["kind"] }) {
  const [filter, setFilter] = useState<FilterId>(only ?? "all");
  const shown = projects.filter((p) => filter === "all" || p.kind === filter);

  return (
    <div>
      {only ? null : (
        <div role="group" aria-label="Filter projects" className="mb-10 inline-flex flex-wrap gap-1 rounded-full bg-mist p-1.5">
          {filters.map((f) => {
            const active = f.id === filter;
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(f.id)}
                className={`relative rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-300 ${
                  active ? "text-white" : "text-slate hover:text-ink"
                }`}
              >
                {active ? (
                  <motion.span
                    layoutId="work-filter"
                    className="absolute inset-0 rounded-full bg-ink"
                    transition={{ duration: 0.5, ease: EASE }}
                  />
                ) : null}
                <span className="relative">{f.label}</span>
              </button>
            );
          })}
        </div>
      )}

      <div className="grid gap-x-10 gap-y-14 md:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((project) => (
            <motion.article
              key={project.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.5, ease: EASE }}
              className="group/card"
            >
              <ProjectFrame project={project} />
              <ProjectMeta project={project} />
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
