"use client";

import { motion, useReducedMotion } from "motion/react";
import { CloudOff, FileText, FileCheck2 } from "lucide-react";
import { Button } from "./button";
import { LineReveal, Reveal } from "./motion";

const operations = ["Edit", "Convert", "Manipulate", "Secure"];

function Connector() {
  return (
    <div aria-hidden className="relative h-px flex-1 overflow-hidden bg-white/15">
      <span className="absolute inset-y-0 left-0 w-1/3 animate-flow bg-gradient-to-r from-transparent via-cyan to-transparent" />
    </div>
  );
}

/** Diagram: a PDF goes in, is processed and comes out, all inside the customer's network. */
function Diagram() {
  const reduce = useReducedMotion();
  return (
    <div className="relative">
      <div className="rounded-[1.75rem] border border-dashed border-cyan/45 p-5 sm:p-8">
        <p className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-sky">
          <span className="size-2 rounded-full bg-cyan" />
          Your own network
        </p>
        <div className="flex items-center gap-2 sm:gap-4">
          <div className="grid shrink-0 place-items-center gap-2 text-center">
            <span className="grid size-14 place-items-center rounded-2xl bg-white/8 text-white ring-1 ring-white/15 sm:size-16">
              <FileText className="size-6" strokeWidth={1.5} aria-hidden />
            </span>
            <span className="text-xs text-white/70">Your PDF</span>
          </div>
          <Connector />
          <ul className="grid shrink-0 gap-2">
            {operations.map((op, i) => (
              <motion.li
                key={op}
                animate={
                  reduce
                    ? undefined
                    : { backgroundColor: ["rgba(255,255,255,0.06)", "rgba(20,161,230,0.32)", "rgba(255,255,255,0.06)"] }
                }
                transition={{ duration: 2.4, delay: i * 0.6, repeat: Infinity, repeatDelay: 1.2, ease: "easeInOut" }}
                className="rounded-full bg-white/6 px-4 py-2 text-center text-sm font-medium text-white ring-1 ring-white/15 sm:px-6"
              >
                {op}
              </motion.li>
            ))}
          </ul>
          <Connector />
          <div className="grid shrink-0 place-items-center gap-2 text-center">
            <span className="grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-brand to-cyan text-white sm:size-16">
              <FileCheck2 className="size-6" strokeWidth={1.5} aria-hidden />
            </span>
            <span className="text-xs text-white/70">Result</span>
          </div>
        </div>
      </div>
      <p className="mt-5 flex items-center gap-2.5 pl-2 text-sm text-white/60">
        <CloudOff className="size-4 shrink-0" aria-hidden />
        Third-party servers are never part of the route.
      </p>
    </div>
  );
}

export function PdfUtilsSection() {
  return (
    <section aria-labelledby="pdfutils-heading" className="relative isolate overflow-hidden bg-night text-white">
      <div
        aria-hidden
        className="absolute -right-40 -top-40 -z-10 size-[42rem] rounded-full bg-[radial-gradient(closest-side,rgb(38_65_144/0.75),transparent)]"
      />
      <div className="shell section grid items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        <div>
          <Reveal>
            <p className="text-[0.9375rem] font-medium text-sky">Our product</p>
          </Reveal>
          <div id="pdfutils-heading" className="mt-4">
            <LineReveal
              lines={["PDFUtils keeps", "every document", "in-house."]}
              className="heading text-[clamp(2.1rem,4.6vw,3.9rem)]"
            />
          </div>
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">
              PDFUtils is our all-in-one tool for PDF editing, conversion, manipulation and security. It runs
              on-premise and combines AI capabilities with customizable workflows, so you get the performance
              and control without the risk of third-party data leaks.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/contact/?service=pdfutils" variant="light">
                Ask about PDFUtils
              </Button>
              <Button href="/service/#pdfutils" variant="outline-light">
                How it fits our services
              </Button>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.1}>
          <Diagram />
        </Reveal>
      </div>
    </section>
  );
}
