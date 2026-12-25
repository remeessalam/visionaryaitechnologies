import { mobilePlatforms } from "@/lib/content";
import { LineReveal, Reveal } from "./motion";

/** The mobile technologies we build with. */
export function MobilePlatforms() {
  return (
    <section aria-labelledby="platforms-heading" className="bg-mist">
      <div className="shell section">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-20">
          <div id="platforms-heading">
            <LineReveal lines={["Mobile platforms", "we work with"]} className="heading text-[clamp(2rem,4.2vw,3.5rem)] text-ink" />
          </div>
          <Reveal delay={0.1}>
            <p className="prose-lead">
              Native when the product needs it, cross-platform when one codebase gets you to both stores
              sooner. We will recommend the fit for your app.
            </p>
          </Reveal>
        </div>
        <ul className="mt-12 grid gap-x-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {mobilePlatforms.map((p, i) => (
            <li key={p.name}>
              <Reveal delay={(i % 4) * 0.06} className="h-full border-t border-ink/15 py-6">
                <h3 className="heading text-xl text-ink">{p.name}</h3>
                <p className="mt-2 text-slate">{p.text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
