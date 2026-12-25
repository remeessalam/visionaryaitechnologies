import { company } from "@/lib/content";
import { Button } from "./button";
import { LineReveal, Reveal } from "./motion";
import { WhatsAppIcon } from "./social";

export function CallToAction() {
  return (
    <section aria-labelledby="cta-heading" className="bg-white pb-[clamp(4.5rem,10vw,9rem)]">
      <div className="shell">
        <div className="relative isolate overflow-hidden rounded-[2rem] bg-night px-7 py-16 text-white sm:px-14 sm:py-20 lg:px-20 lg:py-24">
          <svg aria-hidden viewBox="0 0 600 600" fill="none" className="absolute -bottom-10 right-[-6rem] -z-10 h-[125%] opacity-70 sm:right-[-2rem]">
            {Array.from({ length: 13 }, (_, i) => {
              const deg = 14 + i * 1.4;
              const a = (deg * Math.PI) / 180;
              const dx = Math.sin(a) * 900;
              const dy = Math.cos(a) * 900;
              const o = (0.15 + 0.5 * Math.sin((Math.PI * i) / 12)).toFixed(2);
              return (
                <g key={i} strokeWidth="1.2" vectorEffect="non-scaling-stroke">
                  <path d={`M300 590 L${(300 - dx).toFixed(1)} ${(590 - dy).toFixed(1)}`} stroke="#3d6fd1" strokeOpacity={o} />
                  <path d={`M300 590 L${(300 + dx).toFixed(1)} ${(590 - dy).toFixed(1)}`} stroke="#14a1e6" strokeOpacity={o} />
                </g>
              );
            })}
          </svg>
          <div id="cta-heading">
            <LineReveal
              lines={["Tell us what", "you are building."]}
              className="display max-w-[14ch] text-[clamp(2.4rem,6.4vw,5.25rem)]"
            />
          </div>
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-lg text-lg text-white/75">
              Share the idea, the deadline and the constraints. We will reply with how we would approach it.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href="/contact/" variant="light">
                Start a project
              </Button>
              <Button href={company.whatsapp} variant="outline-light" external>
                <WhatsAppIcon className="size-4" />
                Message us on WhatsApp
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
