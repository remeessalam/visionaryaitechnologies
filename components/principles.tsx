import { principles } from "@/lib/content";
import { Button } from "./button";
import { LineReveal, Reveal } from "./motion";

/** How we work, with a short introduction to the company. */
export function PrinciplesSection({ withIntro = true }: { withIntro?: boolean }) {
  return (
    <section aria-labelledby="principles-heading" className="bg-white">
      <div className="shell section">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div id="principles-heading">
            <LineReveal
              lines={["A team that treats", "your product", "like its own"]}
              className="heading text-[clamp(2rem,4.2vw,3.5rem)] text-ink"
            />
          </div>
          {withIntro ? (
            <Reveal delay={0.1}>
              <p className="prose-lead">
                We are a mobile app development and IT solutions company based in India, with years of
                experience across apps for Google Play, the App Store and wearables, and in technologies such
                as blockchain, AI, VR and AR.
              </p>
              <Button href="/about/" variant="secondary" className="mt-7">
                About the company
              </Button>
            </Reveal>
          ) : null}
        </div>
        <ul className="mt-14 grid gap-x-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {principles.map((p, i) => (
            <li key={p.title}>
              <Reveal delay={i * 0.08} className="h-full border-t border-ink/15 py-7">
                <h3 className="heading text-xl text-ink">{p.title}</h3>
                <p className="mt-3 text-slate">{p.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
