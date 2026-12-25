import { Button } from "./button";
import { LineReveal, Reveal } from "./motion";
import { Sightlines } from "./sightlines";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-[4.75rem]">
      <div className="shell flex min-h-[calc(100svh-4.75rem)] flex-col justify-end pb-12 pt-24 lg:pb-16">
        {/* On small screens the rays sit above this block; on large screens they fill the right side of the section. */}
        <div className="relative lg:static">
          <Sightlines />
          <LineReveal
            as="h1"
            onMount
            delay={0.15}
            lines={["Software built", "with foresight."]}
            className="display max-w-[12ch] text-[clamp(2.9rem,9.4vw,8.5rem)] text-ink"
          />
          <Reveal delay={0.55} y={16}>
            <p className="prose-lead mt-8 max-w-[31rem] lg:mt-10">
              Visionary AI Technologies is a product engineering studio based in India. We design, build and
              maintain mobile apps, web platforms, and AI and data systems for startups and enterprises around
              the world.
            </p>
          </Reveal>
          <Reveal delay={0.7} y={16} className="mt-8 flex flex-wrap gap-3">
            <Button href="/contact/">Start a project</Button>
            <Button href="/project/" variant="secondary">
              See our work
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
