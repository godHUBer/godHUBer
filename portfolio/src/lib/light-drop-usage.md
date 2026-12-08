# Light Drop cursor

`light-drop.js` is a dependency-free WebGL2 cursor renderer. It is integrated across this Next.js App Router site through `src/components/fx/light-drop-cursor.tsx`, mounted in `src/app/layout.tsx`, and destroyed in the React effect cleanup.

## Use in plain JavaScript

```js
import { createLightDrop } from "@/lib/light-drop.js";

const drop = createLightDrop({
  area: "#hero", // element, selector, or omit for the whole document body
  size: 12,
  tail: 3,
  follow: 80,
  wobble: 0.5,
  line: 2.6,
  halo: 0.2,
  colours: ["#6b9efa", "#edb370"],
  hideCursor: true,
  clickBurst: true,
});

drop.set({ size: 14, clickBurst: false });
drop.destroy(); // required when disposing the area
```

## React cleanup

```tsx
useEffect(() => {
  const drop = createLightDrop({ area: areaRef.current, clickBurst: true });
  return () => drop.destroy();
}, []);
```

The renderer makes a small, fixed 360px canvas, caps its backing resolution to DPR 1.5, and scissors WebGL drawing to its central drop region. It renders a 12-blob metaball contour with a spring-following head and linked tail. Click dispersion is opt-in and ignores touch, keyboard-generated clicks, form controls, and reduced-motion users. Touch tracking is shown only while a finger is down. `hideCursor` leaves native text-entry cursors available. Reduced-motion users receive no custom cursor. If WebGL2 is unavailable, it fails closed without adding a substitute cursor.
