"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { projects } from "@/lib/content";
import { Button } from "./button";
import { LineReveal } from "./motion";
import { ProjectFrame, ProjectMeta } from "./project-frame";

const featured = projects.slice(0, 7);

/**
 * Selected work. On large screens the section pins and vertical scrolling
 * moves the projects sideways; on touch screens it is a normal swipeable row.
 */
export function WorkRail() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const distance = useRef(0);
  const [extra, setExtra] = useState(0);
  const [wide, setWide] = useState(false);
  const reduce = useReducedMotion();
  const pinned = wide && !reduce;

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (hover: hover)");
    const measure = () => {
      setWide(mq.matches);
      if (!track.current) return;
      const d = Math.max(0, track.current.scrollWidth - track.current.clientWidth);
      distance.current = d;
      setExtra(d);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    mq.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      mq.removeEventListener("change", measure);
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, (v) => -v * distance.current);
  const bar = useTransform(scrollYProgress, [0, 1], ["8%", "100%"]);

  return (
    <section
      ref={section}
      aria-labelledby="work-heading"
      className="relative bg-white"
      style={pinned ? { height: `calc(100svh + ${extra}px)` } : undefined}
    >
      <div className={pinned ? "sticky top-0 flex h-svh flex-col justify-center overflow-hidden pb-8 pt-24" : "section overflow-hidden"}>
        <div className="shell flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <div id="work-heading">
            <LineReveal lines={["Selected work"]} className="heading text-[clamp(2rem,4.6vw,3.75rem)] text-ink" />
          </div>
          <div className="flex items-center gap-6">
            {pinned ? (
              <div aria-hidden className="hidden h-px w-40 overflow-hidden bg-line xl:block">
                <motion.div style={{ width: bar }} className="h-full bg-gradient-to-r from-deep to-cyan" />
              </div>
            ) : null}
            <Button href="/project/" variant="secondary">
              All projects
            </Button>
          </div>
        </div>

        <motion.div
          ref={track}
          style={pinned ? { x } : undefined}
          className={`mt-9 flex gap-7 px-[clamp(1.25rem,4vw,3rem)] lg:gap-10 ${
            pinned ? "" : "no-scrollbar snap-x snap-mandatory overflow-x-auto pb-2"
          }`}
        >
          {featured.map((project, i) => (
            <article
              key={project.slug}
              className="group/card w-[min(82vw,26rem)] shrink-0 snap-start lg:w-[calc(min(48svh,29rem)*4/3)]"
            >
              <ProjectFrame project={project} priority={i < 2} />
              <ProjectMeta project={project} />
            </article>
          ))}
          <div className="grid w-[min(70vw,20rem)] shrink-0 snap-start place-items-center self-stretch rounded-2xl border border-dashed border-line p-8 text-center">
            <div>
              <p className="heading text-2xl text-ink">{projects.length - featured.length} more projects</p>
              <p className="mt-2 text-slate">Web platforms and mobile apps we have shipped.</p>
              <Button href="/project/" className="mt-5">
                View all work
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
