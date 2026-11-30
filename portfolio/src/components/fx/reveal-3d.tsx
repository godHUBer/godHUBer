"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

interface Reveal3DProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/** Flips its children up from a 3D angle the first time they scroll into view. */
export function Reveal3D({ children, className, delay = 0 }: Reveal3DProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      style={{ transformPerspective: 1000, transformOrigin: "50% 100%" }}
      initial={reduce ? false : { rotateX: -28, opacity: 0, y: 24 }}
      whileInView={{ rotateX: 0, opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default Reveal3D;
