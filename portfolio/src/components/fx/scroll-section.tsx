"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ScrollSectionProps {
  id?: string;
  label?: string;
  className?: string;
  children: ReactNode;
}

/**
 * Section that unfolds in 3D as it scrolls into view, with a large ghosted
 * label drifting sideways behind its content for a sense of depth.
 */
export function ScrollSection({ id, label, className, children }: ScrollSectionProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const p = useSpring(scrollYProgress, { stiffness: 110, damping: 30, restDelta: 0.001 });

  const rotateX = useTransform(p, [0, 0.4], [16, 0]);
  const scale = useTransform(p, [0, 0.4], [0.94, 1]);
  const opacity = useTransform(p, [0, 0.2], [0.25, 1]);
  const labelX = useTransform(p, [0, 1], [-140, 140]);

  return (
    <section
      ref={ref}
      id={id}
      className={cn("relative overflow-x-clip", className)}
      style={{ perspective: 1200 }}
    >
      {label && (
        <motion.span
          aria-hidden
          style={{ x: reduce ? 0 : labelX }}
          className="pointer-events-none absolute -top-[0.2em] left-0 -z-10 select-none whitespace-nowrap font-display text-[clamp(4rem,15vw,13rem)] font-semibold leading-none text-foreground/[0.05]"
        >
          {label}
        </motion.span>
      )}
      <motion.div
        style={{
          rotateX: reduce ? 0 : rotateX,
          scale: reduce ? 1 : scale,
          opacity: reduce ? 1 : opacity,
          transformOrigin: "50% 0%",
        }}
      >
        {children}
      </motion.div>
    </section>
  );
}

export default ScrollSection;
