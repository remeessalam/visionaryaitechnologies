"use client";

import { motion, useInView, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { processSteps } from "@/lib/content";
import { LineReveal, Reveal } from "./motion";

function Step({ index, title, text }: { index: number; title: string; text: string }) {
  const ref = useRef<HTMLLIElement>(null);
  const reached = useInView(ref, { margin: "0px 0px -45% 0px" });
  return (
    <li ref={ref} className="relative grid grid-cols-[3rem_minmax(0,1fr)] gap-x-5 pb-11 last:pb-0 sm:grid-cols-[3.5rem_minmax(0,1fr)] sm:gap-x-8">
      <span
        className={`relative z-10 grid size-12 place-items-center rounded-full border text-[0.9375rem] font-semibold tabular-nums transition-colors duration-500 sm:size-14 ${
          reached ? "border-transparent bg-ink text-white" : "border-line bg-white text-slate"
        }`}
      >
        {index + 1}
      </span>
      <div className="pt-2 sm:pt-3">
        <h3 className="heading text-[1.375rem] text-ink sm:text-2xl">{title}</h3>
        <p className="mt-2 max-w-xl text-slate">{text}</p>
      </div>
    </li>
  );
}

/** The seven delivery steps. The line down the side fills as the list is read. */
export function ProcessSection() {
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 62%", "end 62%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <section aria-labelledby="process-heading" className="bg-mist">
      <div className="shell section grid gap-12 lg:grid-cols-[0.85fr_1fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div id="process-heading">
            <LineReveal lines={["How a project", "runs with us"]} className="heading text-[clamp(2rem,4.2vw,3.5rem)] text-ink" />
          </div>
          <Reveal delay={0.1}>
            <p className="prose-lead mt-6">
              Every project moves through the same seven steps. You know what is happening now, what comes
              next, and what you will be asked to review along the way.
            </p>
          </Reveal>
        </div>
        <div className="relative">
          <div aria-hidden className="absolute bottom-6 left-6 top-6 w-px -translate-x-1/2 bg-line sm:left-7">
            <motion.div style={{ scaleY }} className="size-full origin-top bg-gradient-to-b from-deep to-cyan" />
          </div>
          <ol ref={list}>
            {processSteps.map((step, i) => (
              <Step key={step.title} index={i} title={step.title} text={step.text} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
