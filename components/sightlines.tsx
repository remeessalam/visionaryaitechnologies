"use client";

import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useMemo } from "react";

// The hero graphic: rays of light fanning out from a single point in the
// shape of the logo's V. The left arm is the logo's deep blue, the right arm
// its cyan. The fan leans slightly toward the pointer.

const VERTEX = { x: 500, y: 965 };
const LENGTH = 1500;

type Ray = { d: string; color: string; opacity: number; delay: number; width: number };

function buildRays(): Ray[] {
  const rays: Ray[] = [];
  const push = (deg: number, color: string, opacity: number, width: number) => {
    const a = (deg * Math.PI) / 180;
    const x = VERTEX.x + Math.sin(a) * LENGTH;
    const y = VERTEX.y - Math.cos(a) * LENGTH;
    rays.push({
      d: `M${VERTEX.x} ${VERTEX.y} L${x.toFixed(1)} ${y.toFixed(1)}`,
      color,
      opacity,
      width,
      delay: 0.25 + (Math.abs(deg) / 34) * 0.9,
    });
  };
  const ARM = 15;
  for (let i = 0; i < ARM; i++) {
    const t = i / (ARM - 1);
    // Brightest in the middle of each arm, fading toward its edges.
    const strength = 0.22 + 0.7 * Math.sin(Math.PI * t);
    const deg = 15 + t * 17;
    push(-deg, "#264190", strength, 1.3);
    push(deg, "#14a1e6", strength, 1.3);
  }
  for (const deg of [-10, -5, 0, 5, 10]) push(deg, "#2a5fa4", 0.14, 1);
  return rays;
}

export function Sightlines() {
  const rays = useMemo(buildRays, []);
  const reduce = useReducedMotion();

  const pointer = useMotionValue(0);
  const lean = useSpring(pointer, { stiffness: 40, damping: 16, mass: 0.8 });
  const rotate = useTransform(lean, [-1, 1], [-3.5, 3.5]);

  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 700], [1, 0.1]);
  const scale = useTransform(scrollY, [0, 700], [1, 1.14]);

  useEffect(() => {
    if (reduce) return;
    const onMove = (e: PointerEvent) => pointer.set((e.clientX / window.innerWidth) * 2 - 1);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [pointer, reduce]);

  return (
    <motion.div
      aria-hidden
      style={{ opacity, scale }}
      className="pointer-events-none absolute bottom-full left-1/2 -z-10 -mb-3 aspect-square h-[56svh] origin-bottom -translate-x-1/2 lg:-bottom-[4%] lg:left-auto lg:right-[-19%] lg:mb-0 lg:h-[118%] lg:translate-x-0"
    >
      <motion.svg
        viewBox="0 0 1000 1000"
        className="size-full overflow-visible [mask-image:linear-gradient(to_top,black_55%,transparent_98%)]"
        style={{ rotate, transformOrigin: "50% 96.5%" }}
        fill="none"
      >
        {rays.map((ray, i) => (
          <motion.path
            key={i}
            d={ray.d}
            stroke={ray.color}
            strokeWidth={ray.width}
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: ray.opacity }}
            transition={{ duration: 1.9, ease: [0.16, 1, 0.3, 1], delay: ray.delay }}
          />
        ))}
        {/* A few pulses that keep travelling outward once the rays are drawn. */}
        {!reduce
          ? rays
              .filter((_, i) => i % 5 === 2 && i < 30)
              .map((ray, i) => (
                <motion.path
                  key={`pulse-${i}`}
                  d={ray.d}
                  stroke={ray.color}
                  strokeWidth={2.4}
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  pathLength={1}
                  strokeDasharray="0.05 1"
                  initial={{ strokeDashoffset: 0.05, opacity: 0 }}
                  animate={{ strokeDashoffset: -1, opacity: [0, 0.9, 0.9, 0] }}
                  transition={{ duration: 4.5, ease: "easeOut", delay: 2.4 + i * 0.85, repeat: Infinity, repeatDelay: 2.2 }}
                />
              ))
          : null}
      </motion.svg>
      <div className="absolute bottom-[1.5%] left-1/2 size-[22%] -translate-x-1/2 translate-y-1/2 rounded-full bg-cyan/25 blur-3xl" />
    </motion.div>
  );
}
