# Liquid glass dock

The renderer is dependency-free and lives in `src/lib/liquid-glass.js`. The floating dock is already wired up in `src/components/navbar.tsx`; its React effect calls `destroy()` on unmount.

## Use it on another area

```html
<div class="glass-area" id="my-dock">
  <canvas><!-- the renderer inserts its own background canvas --></canvas>
  <a data-glass href="/">Home</a>
  <button data-glass>About</button>
</div>
```

```css
.glass-area {
  position: relative;
  isolation: isolate;
  /* Give the area a measurable size and clipping/shape as desired. */
}
.glass-area [data-glass] { background: transparent; }
```

```js
import { createLiquidGlass } from "@/lib/liquid-glass.js";

const area = document.querySelector("#my-dock");
const glass = createLiquidGlass(area, {
  rimWidth: 38,
  bend: 1.4,
  dispersion: 0.22,
  zoom: 1.06,
  highlight: 0.9,
});

// Update values or force geometry to be remeasured after external layout changes.
glass.set({ bend: 1.6 });
glass.refresh();

// Call when removing the area.
glass.destroy();
```

React cleanup:

```tsx
useEffect(() => {
  if (!areaRef.current) return;
  const glass = createLiquidGlass(areaRef.current);
  return () => glass.destroy();
}, []);
```

The canvas paints its own animated soft-color backdrop, then refracts it through at most 12 `[data-glass]` rounded rectangles. It suspends drawing while offscreen or when the document is hidden, limits pixel ratio to 1.5, and uses a static backdrop for reduced-motion users. If WebGL2 is unavailable, the targets get the requested frosted-glass CSS fallback. This standalone implementation does not sample the page behind the area: the simulated background is rendered by the canvas itself, as required for correct refraction.
