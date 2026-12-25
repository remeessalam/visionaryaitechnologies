import Image from "next/image";
import type { Project } from "@/lib/content";

/** A project screenshot: web projects sit in a browser window, apps on a plain panel. */
export function ProjectFrame({ project, priority = false }: { project: Project; priority?: boolean }) {
  if (project.kind === "web") {
    return (
      <div className="flex aspect-[4/3] w-full flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-[0_32px_60px_-34px_rgb(13_31_69/0.4)]">
        <div className="flex items-center gap-1.5 border-b border-line bg-mist px-4 py-2.5">
          <span className="size-2.5 rounded-full bg-line" />
          <span className="size-2.5 rounded-full bg-line" />
          <span className="size-2.5 rounded-full bg-line" />
          <span className="mx-auto -translate-x-5 rounded-md bg-white px-4 py-0.5 text-xs text-slate">{project.host}</span>
        </div>
        <div className="relative flex-1 overflow-hidden">
          <Image
            src={project.image}
            alt={`${project.name} website`}
            width={project.width}
            height={project.height}
            priority={priority}
            className="absolute inset-0 size-full object-cover object-top transition-transform duration-[1.2s] ease-expo group-hover/card:scale-[1.035]"
          />
        </div>
      </div>
    );
  }
  return (
    <div className="grid aspect-[4/3] w-full place-items-center overflow-hidden rounded-2xl bg-gradient-to-br from-mist to-[#dfe9f7] p-[6%]">
      <Image
        src={project.image}
        alt={`${project.name} app screens`}
        width={project.width}
        height={project.height}
        priority={priority}
        className="max-h-full w-auto rounded-xl object-contain shadow-[0_24px_50px_-26px_rgb(13_31_69/0.5)] transition-transform duration-[1.2s] ease-expo group-hover/card:scale-[1.035]"
      />
    </div>
  );
}

export function ProjectMeta({ project }: { project: Project }) {
  return (
    <div className="mt-5">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="heading text-2xl text-ink">{project.name}</h3>
        <span className="shrink-0 text-sm text-slate">{project.kind === "web" ? "Web platform" : "Mobile app"}</span>
      </div>
      <p className="mt-2 text-slate">{project.summary}</p>
      {project.url ? (
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-brand underline-offset-4 hover:underline"
        >
          Visit {project.host}
          <svg viewBox="0 0 12 12" className="size-3" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
            <path d="M3 9 9 3M4 3h5v5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      ) : null}
    </div>
  );
}
