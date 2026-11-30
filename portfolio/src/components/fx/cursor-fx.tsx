"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { useEffect, useState, useSyncExternalStore } from "react";

interface Ripple {
  id: number;
  x: number;
  y: number;
}

const INTERACTIVE =
  "a, button, input, textarea, select, summary, label, [role='button']";

function canUseCustomCursor() {
  return (
    window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

const subscribeNoop = () => () => {};
function useCustomCursorEnabled() {
  return useSyncExternalStore(subscribeNoop, canUseCustomCursor, () => false);
}

/**
 * Custom cursor for fine pointers: a dot that snaps to the pointer, a ring
 * that trails it, a text label on elements with `data-cursor`, and a ripple
 * on click. Disabled on touch devices and for reduced-motion users.
 */
export function CustomCursor() {
  const enabled = useCustomCursorEnabled();
  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState("");
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 420, damping: 38, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 420, damping: 38, mass: 0.5 });

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add("has-custom-cursor");

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const over = (e: PointerEvent) => {
      const target = e.target as Element | null;
      setHovering(!!target?.closest?.(INTERACTIVE));
      const labelled = target?.closest?.<HTMLElement>("[data-cursor]");
      setLabel(labelled?.dataset.cursor ?? "");
    };
    const down = (e: PointerEvent) => {
      const id = Date.now() + Math.random();
      setRipples((r) => [...r.slice(-4), { id, x: e.clientX, y: e.clientY }]);
      window.setTimeout(
        () => setRipples((r) => r.filter((item) => item.id !== id)),
        700
      );
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("pointerover", over);
    window.addEventListener("pointerdown", down);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      window.removeEventListener("pointerdown", down);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground"
        style={{ x, y }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[100] size-9 -translate-x-1/2 -translate-y-1/2 rounded-full border border-foreground/60"
        style={{ x: ringX, y: ringY }}
        animate={{ scale: label ? 2.4 : hovering ? 1.7 : 1 }}
        transition={{ type: "spring", stiffness: 350, damping: 26 }}
      />
      {label && (
        <motion.span
          aria-hidden
          className="pointer-events-none fixed left-0 top-0 z-[100] translate-x-5 translate-y-5 whitespace-nowrap rounded-full bg-foreground px-3 py-1 font-display text-xs font-semibold text-background"
          style={{ x: ringX, y: ringY }}
        >
          {label}
        </motion.span>
      )}
      {ripples.map((r) => (
        <motion.span
          key={r.id}
          aria-hidden
          className="pointer-events-none fixed z-[99] size-12 rounded-full border border-foreground/50"
          style={{ left: r.x - 24, top: r.y - 24 }}
          initial={{ scale: 0.2, opacity: 0.7 }}
          animate={{ scale: 1.6, opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
      ))}
    </>
  );
}

const SPOTLIGHT_SIZE = 560;

/** Soft light that follows the pointer across the whole viewport. */
export function Spotlight() {
  const enabled = useCustomCursorEnabled();
  const x = useMotionValue(-1000);
  const y = useMotionValue(-1000);
  const sx = useSpring(x, { stiffness: 120, damping: 24 });
  const sy = useSpring(y, { stiffness: 120, damping: 24 });

  useEffect(() => {
    if (!enabled) return;
    const move = (e: PointerEvent) => {
      x.set(e.clientX - SPOTLIGHT_SIZE / 2);
      y.set(e.clientY - SPOTLIGHT_SIZE / 2);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [enabled, x, y]);

  if (!enabled) return null;

  // Small fixed element moved with transforms only, so pointer movement
  // never repaints or re-rasterises a full-screen layer.
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[1] rounded-full"
      style={{
        width: SPOTLIGHT_SIZE,
        height: SPOTLIGHT_SIZE,
        x: sx,
        y: sy,
        background:
          "radial-gradient(circle, color-mix(in oklab, var(--foreground) 8%, transparent), transparent 70%)",
      }}
    />
  );
}

/** Thin progress bar at the top of the viewport that fills as you scroll. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28 });
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-[101] h-[3px] origin-left bg-primary"
      style={{ scaleX }}
    />
  );
}
