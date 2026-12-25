import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "light" | "outline-light";

const base =
  "group/btn relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3.5 text-[0.9375rem] font-medium leading-none transition-colors duration-300";

const variants: Record<Variant, string> = {
  primary: "bg-ink text-white",
  secondary: "border border-line bg-white text-ink hover:border-ink",
  light: "bg-white text-ink",
  "outline-light": "border border-white/30 text-white hover:border-white",
};

// The filled variants get a gradient that rises from the bottom edge on hover.
const fill: Partial<Record<Variant, string>> = {
  primary: "from-deep to-cyan",
  light: "from-sky to-white",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
};

export function Button({ href, children, variant = "primary", className = "", external = false }: Props) {
  const inner = (
    <>
      {fill[variant] ? (
        <span
          aria-hidden
          className={`absolute inset-0 translate-y-full bg-gradient-to-r ${fill[variant]} transition-transform duration-500 ease-expo group-hover/btn:translate-y-0`}
        />
      ) : null}
      <span className="relative inline-flex items-center gap-2">{children}</span>
    </>
  );
  const cls = `${base} ${variants[variant]} ${className}`;
  if (external) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
