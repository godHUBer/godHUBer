"use client";

import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  type MotionValue,
} from "motion/react";
import { useEffect, type ReactNode } from "react";
import { TiltCard } from "@/components/fx/tilt-card";

// Expo-out: starts very fast (violent spin) and decelerates hard into place.
const SETTLE_EASE = [0.16, 1, 0.3, 1] as const;

interface RingSpec {
  /** Static orientation of the ring's plane, in degrees. */
  tilt: { x: number; y: number };
  /** Starting spin on each axis during the intro. */
  start: { x: number; y: number; z: number };
  /** Seconds per full turn once settled. */
  idleSeconds: number;
  /** Idle spin direction. */
  reverse?: boolean;
}

const RINGS: RingSpec[] = [
  { tilt: { x: 72, y: 0 }, start: { x: 1440, y: -900, z: 1080 }, idleSeconds: 9 },
  { tilt: { x: 0, y: 72 }, start: { x: -1260, y: 1080, z: -900 }, idleSeconds: 13, reverse: true },
  { tilt: { x: 58, y: -35 }, start: { x: 1080, y: 1260, z: -1440 }, idleSeconds: 17 },
];

/** One gyroscope ring: tumbles on load, settles, then drifts slowly forever. */
function GyroRing({ spec, reduce }: { spec: RingSpec; reduce: boolean }) {
  const rx = useMotionValue(reduce ? 0 : spec.start.x);
  const ry = useMotionValue(reduce ? 0 : spec.start.y);
  const rz = useMotionValue(reduce ? 0 : spec.start.z);

  useEffect(() => {
    if (reduce) return;
    let idle: { stop: () => void } | undefined;
    let stopped = false;

    (async () => {
      const settle = { duration: 3, ease: SETTLE_EASE };
      await Promise.all([
        animate(rx, 0, settle),
        animate(ry, 0, settle),
        animate(rz, 0, settle),
      ]);
      if (stopped) return;
      const turn = spec.reverse ? -360 : 360;
      idle = animate(rz, turn, {
        duration: spec.idleSeconds,
        repeat: Infinity,
        ease: "linear",
      });
    })();

    return () => {
      stopped = true;
      idle?.stop();
    };
  }, [reduce, rx, ry, rz, spec]);

  return (
    <div
      aria-hidden
      className="pointer-events-none absolute -inset-[18px] [transform-style:preserve-3d]"
      style={{ transform: `rotateX(${spec.tilt.x}deg) rotateY(${spec.tilt.y}deg)` }}
    >
      <RingBand rx={rx} ry={ry} rz={rz} />
    </div>
  );
}

function RingBand({
  rx,
  ry,
  rz,
}: {
  rx: MotionValue<number>;
  ry: MotionValue<number>;
  rz: MotionValue<number>;
}) {
  return (
    <motion.div
      className="absolute inset-0 rounded-full border-[1.5px] border-foreground/40 shadow-[0_0_12px_-2px_rgba(0,0,0,0.25)] [transform-style:preserve-3d]"
      style={{ rotateX: rx, rotateY: ry, rotateZ: rz }}
    >
      <span className="absolute -top-[5px] left-1/2 size-2.5 -translate-x-1/2 rounded-full bg-primary shadow-[0_0_10px_2px_rgba(0,0,0,0.25)]" />
    </motion.div>
  );
}

/**
 * Avatar framed by three 3D gyroscope rings and a shiny gold halo.
 * On load the rings tumble violently, settle into place, the gold ring
 * fades in around the profile, and the rings then drift slowly.
 */
export function OrbitAvatar({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion() ?? false;

  return (
    <div className="relative size-24 md:size-32 [perspective:800px]">
      <TiltCard maxTilt={12} glare={false} className="size-full">
        <div className="relative size-full [transform-style:preserve-3d]">
          {children}

          {!reduce &&
            RINGS.map((spec, i) => (
              <GyroRing key={i} spec={spec} reduce={reduce} />
            ))}

          <motion.div
            aria-hidden
            className="fx-gold pointer-events-none absolute -inset-[8px] rounded-full"
            initial={reduce ? false : { opacity: 0, scale: 0.55, rotate: -220 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{
              delay: reduce ? 0 : 2.2,
              duration: 1.4,
              ease: SETTLE_EASE,
            }}
          />
        </div>
      </TiltCard>
    </div>
  );
}

export default OrbitAvatar;
