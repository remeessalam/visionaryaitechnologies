import { projects } from "@/lib/content";

/** A slow band of the product names we have shipped. */
export function WorkMarquee() {
  const names = projects.map((p) => p.name);
  return (
    <div className="border-y border-line bg-white py-5">
      <p className="sr-only">Products we have built: {names.join(", ")}.</p>
      <div aria-hidden className="group flex overflow-hidden">
        <div className="flex w-max shrink-0 animate-marquee items-center group-hover:[animation-play-state:paused]">
          {[...names, ...names].map((name, i) => (
            <span key={i} className="flex items-center">
              <span className="heading px-7 text-xl text-slate sm:text-2xl">{name}</span>
              <svg viewBox="0 0 12 12" className="size-2.5 text-cyan" fill="currentColor">
                <path d="M0 1h3.2L6 8l2.8-7H12L7.6 11H4.4L0 1Z" />
              </svg>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
