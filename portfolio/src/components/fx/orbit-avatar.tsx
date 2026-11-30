import type { ReactNode } from "react";
import { TiltCard } from "@/components/fx/tilt-card";

/**
 * Wraps the avatar in a 3D-tilting frame with three rings orbiting it.
 * Ring motion is pure CSS (see `.fx-ring` in globals.css) and is disabled
 * for reduced-motion users.
 */
export function OrbitAvatar({ children }: { children: ReactNode }) {
  return (
    <div className="relative size-24 md:size-32 [perspective:700px]">
      <TiltCard maxTilt={14} glare={false} className="size-full">
        <div className="relative size-full [transform-style:preserve-3d]">
          {children}
          <div aria-hidden className="fx-ring fx-ring-a">
            <span className="fx-dot" />
          </div>
          <div aria-hidden className="fx-ring fx-ring-b">
            <span className="fx-dot" />
          </div>
          <div aria-hidden className="fx-ring fx-ring-c">
            <span className="fx-dot" />
          </div>
        </div>
      </TiltCard>
    </div>
  );
}

export default OrbitAvatar;
