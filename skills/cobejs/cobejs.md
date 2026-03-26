---
name: cobejs
description: Use when adding a lightweight interactive globe with cobe (canvas setup, markers, interaction, performance, integration with React/Next.js).
keywords: web-design, ui-design, javascript, performance, best-practices, react, nextjs
---

Cobe.js is a small, focused WebGL globe library — ideal for spinning globes with location markers in hero sections or decorative UI, without pulling in a full Three.js setup.

## When to Use This Skill

- A "spinning globe" / location markers in hero or about pages
- You want a small, focused globe lib (not full Three.js)
- Decorative + interactive (markers, rotation) with minimal setup

## Key APIs & Patterns

### Core

```js
import createGlobe from "cobe";

const globe = createGlobe(canvas, {
  ...options,
  onRender(state) { /* called every frame */ }
});
```

### Important Options

| Option            | Description                                      |
|-------------------|--------------------------------------------------|
| `devicePixelRatio`| DPR for sharp rendering (clamp to 1–2 on mobile)|
| `width`, `height` | Canvas dimensions (scaled for DPR)               |
| `phi`, `theta`    | Rotation angles                                  |
| `scale`           | Globe zoom level                                 |
| `dark`            | 0 = light mode, 1 = dark mode                   |
| `diffuse`         | Light diffusion intensity                        |
| `baseColor`       | Globe surface color `[r, g, b]` (0–1 range)     |
| `markerColor`     | Default marker color `[r, g, b]`                 |
| `glowColor`       | Atmospheric glow color `[r, g, b]`               |
| `markers`         | `[{ location: [lat, lon], size, color? }]`       |

### Lifecycle

```js
globe.toggle();   // pause/resume RAF
globe.destroy();  // remove instance and clean up
```

## Quick Recipe: Responsive Globe with Markers

```js
import createGlobe from "cobe";

const canvas = document.getElementById("cobe");
let phi = 0;

function setup() {
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio, 2);
  canvas.width  = Math.round(rect.width  * dpr);
  canvas.height = Math.round(rect.height * dpr);

  return createGlobe(canvas, {
    devicePixelRatio: dpr,
    width:  canvas.width,
    height: canvas.height,
    phi: 0,
    theta: 0.2,
    dark: 0,
    diffuse: 1.2,
    scale: 1,
    mapSamples: 16000,
    mapBrightness: 6,
    baseColor:   [0.2, 0.2, 0.25],
    glowColor:   [1, 1, 1],
    markerColor: [0.8, 0.5, 1],
    markers: [
      { location: [1.3521, 103.8198], size: 0.08 } // Singapore
    ],
    onRender: (state) => {
      state.phi = phi;
      phi += 0.01;
    },
  });
}

let globe = setup();
window.addEventListener("resize", () => {
  globe.destroy();
  globe = setup();
});
```

## React / Next.js Integration

```jsx
import { useEffect, useRef } from "react";
import createGlobe from "cobe";

export default function Globe() {
  const canvasRef = useRef(null);

  useEffect(() => {
    let phi = 0;
    const canvas = canvasRef.current;
    const dpr = Math.min(window.devicePixelRatio, 2);

    const globe = createGlobe(canvas, {
      devicePixelRatio: dpr,
      width:  canvas.offsetWidth  * dpr,
      height: canvas.offsetHeight * dpr,
      phi: 0,
      theta: 0.3,
      dark: 1,
      diffuse: 1.2,
      scale: 1,
      mapSamples: 16000,
      mapBrightness: 6,
      baseColor:   [0.3, 0.3, 0.3],
      glowColor:   [0.1, 0.1, 0.1],
      markerColor: [0.8, 0.5, 1],
      markers: [
        { location: [37.7749, -122.4194], size: 0.07 }, // San Francisco
        { location: [51.5074,  -0.1278],  size: 0.05 }, // London
      ],
      onRender: (state) => {
        state.phi = phi;
        phi += 0.005;
      },
    });

    return () => globe.destroy();
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: "100%", aspectRatio: "1 / 1" }}
    />
  );
}
```

## Common Pitfalls

**Canvas sizing mismatch**
Set CSS size AND set `canvas.width/height` scaled for DPR. Skipping either causes a blurry or cropped globe.

**Not updating on resize**
Recompute `width`/`height` and recreate the globe instance on `resize`. The library does not auto-adapt.

**Too high DPR on mobile**
Always clamp: `Math.min(window.devicePixelRatio, 2)` — higher values tank performance with no visible gain.

## Questions to Ask the User

- Globe size and placement (hero, section, card)?
- Marker locations + colors (brand-aligned)?
- Interaction needs (drag to rotate vs. ambient spin)?
- Light or dark theme?
