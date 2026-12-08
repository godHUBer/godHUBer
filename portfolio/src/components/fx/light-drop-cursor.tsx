"use client";

import { useEffect } from "react";
import { createLightDrop } from "@/lib/light-drop.js";

/** Whole-page liquid cursor; WebGL lifecycle is paired with React unmount. */
export function LightDropCursor() {
  useEffect(() => {
    const drop = createLightDrop({ area: document.body, size: 12, tail: 3, follow: 27, wobble: 0.5, line: 2.6, halo: 0.2, hideCursor: true, clickBurst: true });
    return () => drop.destroy();
  }, []);
  return null;
}
