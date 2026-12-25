import type { ReactNode } from "react";
import { LineReveal, Reveal } from "./motion";

type Props = {
  lines: string[];
  lead: string;
  children?: ReactNode;
};

/** Title block at the top of the inner pages. */
export function PageHero({ lines, lead, children }: Props) {
  return (
    <section className="relative isolate overflow-hidden border-b border-line pt-[4.75rem]">
      <div
        aria-hidden
        className="absolute -right-32 -top-24 -z-10 size-[38rem] rounded-full bg-[radial-gradient(closest-side,rgb(20_161_230/0.14),transparent)]"
      />
      <div className="shell pb-14 pt-16 sm:pt-24 lg:pb-20">
        <LineReveal as="h1" onMount delay={0.1} lines={lines} className="display max-w-[16ch] text-[clamp(2.6rem,7vw,6rem)] text-ink" />
        <Reveal delay={0.4} y={16}>
          <p className="prose-lead mt-7">{lead}</p>
          {children ? <div className="mt-8 flex flex-wrap gap-3">{children}</div> : null}
        </Reveal>
      </div>
    </section>
  );
}
