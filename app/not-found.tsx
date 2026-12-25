import { Button } from "@/components/button";

export default function NotFound() {
  return (
    <section className="pt-[4.75rem]">
      <div className="shell flex min-h-[72svh] flex-col items-start justify-center py-20">
        <h1 className="display text-[clamp(2.6rem,7vw,6rem)] text-ink">This page does not exist.</h1>
        <p className="prose-lead mt-7">
          The address may be mistyped, or the page may have moved when we rebuilt the site. The links below
          cover most of what was here.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/">Go to home</Button>
          <Button href="/service/" variant="secondary">
            Services
          </Button>
          <Button href="/project/" variant="secondary">
            Work
          </Button>
        </div>
      </div>
    </section>
  );
}
