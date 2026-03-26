---
name: animejs
description: JavaScript-based animation on the web. Use when asked for "anime.js", "animejs", or "animate elements" with a JS animation library.
keywords: animation, motion, scroll-effects, javascript, performance, best-practices, documentation, ui-design
---

Anime.js is a lightweight JavaScript animation library with a simple yet powerful API. It works with CSS properties, SVG, DOM attributes, and JavaScript Objects.

## Installation

```bash
npm install animejs
```

```js
// ES Modules
import { animate } from 'animejs';

// CDN (ES Modules)
import { animate } from 'https://esm.sh/animejs';
```

```html
<!-- CDN (UMD) -->
<script src="https://cdn.jsdelivr.net/npm/animejs/dist/bundles/anime.umd.min.js"></script>
<script>
  const { animate } = anime;
</script>
```

## Core Concepts

Anime.js v4 is modular and tree-shakeable — import only what you need:

```js
import { animate, createTimeline, stagger, createDraggable } from 'animejs';

// Standalone modules for smaller bundles
import { animate }        from 'animejs/animation';
import { createTimeline } from 'animejs/timeline';
import { createTimer }    from 'animejs/timer';
```

## Quick Reference

### Basic Animation

```js
import { animate } from 'animejs';

animate('.element', {
  translateX: 250,
  rotate: '1turn',
  duration: 800,
  ease: 'outExpo'
});
```

### Timeline

```js
import { createTimeline } from 'animejs';

const tl = createTimeline({ defaults: { duration: 500 } });
tl.add('.box1', { x: 100 })
  .add('.box2', { x: 100 }, '<')      // Start with previous
  .add('.box3', { x: 100 }, '-=200'); // 200ms before end
```

### Stagger

```js
import { animate, stagger } from 'animejs';

animate('.item', {
  translateY: [-20, 0],
  opacity: [0, 1],
  delay: stagger(100, { from: 'center' }),
  duration: 600
});
```

### Scroll Animation

```js
import { animate, onScroll } from 'animejs';

animate('.element', {
  translateX: [0, 500],
  autoplay: onScroll({
    target: '.element',
    sync: true
  })
});
```

### SVG Line Drawing

```js
import { animate, createDrawable } from 'animejs';

animate(createDrawable('path'), {
  draw: ['0 0', '0 1'],
  duration: 2000,
  ease: 'inOutQuad'
});
```

### Draggable

```js
import { createDraggable, createSpring } from 'animejs';

createDraggable('.draggable', {
  container: '.container',
  releaseEase: createSpring({ stiffness: 200, damping: 20 })
});
```

### Function-Based Values

```js
animate('.element', {
  translateX: (el, i, total) => i * 50,
  rotate:     (el, i) => anime.random(-180, 180),
  delay:      (el, i) => i * 100
});
```

### Keyframes

```js
animate('.element', {
  translateX: [
    { to: 100, duration: 500 },
    { to: 0,   duration: 500, delay: 200 }
  ],
  rotate: ['0turn', '1turn', '0turn']
});
```

### React Integration

```jsx
import { useRef, useEffect } from 'react';
import { animate, createScope } from 'animejs';

function AnimatedComponent() {
  const root  = useRef(null);
  const scope = useRef(null);

  useEffect(() => {
    scope.current = createScope({ root: root.current }).add(() => {
      animate('.box', { rotate: 360 });
    });
    return () => scope.current.revert();
  }, []);

  return (
    <div ref={root}>
      <div className="box" />
    </div>
  );
}
```

## API Overview

### animate()
- **Targets**: CSS Selector, DOM Elements, JS Objects, Arrays
- **Properties**: CSS, transforms, CSS Variables, SVG attributes, HTML attributes
- **Tween values**: Numerical, unit conversion, relative (`+=`, `-=`, `*=`), color, function-based
- **Key params**: `to`, `from`, `delay`, `duration`, `ease`, `composition`, `modifier`
- **Playback**: `loop`, `alternate`, `reversed`, `autoplay`, `frameRate`, `playbackRate`
- **Callbacks**: `onBegin`, `onComplete`, `onUpdate`, `onLoop`, `then()`
- **Methods**: `play()`, `pause()`, `reverse()`, `restart()`, `seek()`, `revert()`

### createTimeline()
- **Time positions**: Absolute (ms), Relative (`<`, `>`, `+=`, `-=`), Labels
- **Methods**: `add()`, `set()`, `sync()`, `label()`, `remove()`, `call()`

### onScroll()
- **Settings**: `container`, `target`, `axis`, `repeat`, `debug`
- **Sync modes**: playback progress, smooth scroll, eased scroll
- **Callbacks**: `onEnter`, `onLeave`, `onEnterForward`, `onLeaveBackward`, `onUpdate`

### createDraggable()
- **Axes**: `x`, `y`, `snap`, `modifier`, `mapTo`
- **Physics**: `releaseMass`, `releaseStiffness`, `releaseDamping`, `releaseEase`
- **Callbacks**: `onGrab`, `onDrag`, `onRelease`, `onSnap`, `onSettle`

### SVG Utilities
- `morphTo()` — shape morphing
- `createDrawable()` — line drawing animation
- `createMotionPath()` — motion path animation

### splitText()
- Split by `lines`, `words`, `chars`
- Settings: `debug`, `includeSpaces`, `accessible`

### Easings
- **Built-in**: `linear`, `easeIn`, `easeOut`, `easeInOut` (Quad, Cubic, Quart, Quint, Sine, Expo, Circ, Back, Elastic, Bounce variants)
- **Custom**: Cubic Bezier, Linear multi-point, Steps, Irregular
- **Spring**: `createSpring({ stiffness, damping, mass, velocity })`

## Bundle Sizes (Minified + Gzipped)

| Module     | Size      |
|------------|-----------|
| Full Bundle| ~24.5 KB  |
| Timer      | ~5.6 KB   |
| Animation  | +5.2 KB   |
| Timeline   | +0.55 KB  |
| Animatable | +0.4 KB   |
| Draggable  | +6.4 KB   |
| Scroll     | +4.3 KB   |
| Scope      | +0.22 KB  |
| SVG        | ~0.35 KB  |
| Stagger    | +0.48 KB  |
| Spring     | ~0.52 KB  |
| WAAPI      | ~3.5 KB   |

## Resources

- [Official Documentation](https://animejs.com/documentation)
- [Easing Editor](https://animejs.com/easing-editor)
- [CodePen Examples](https://codepen.io/collection/Poerqa)
- [GitHub](https://github.com/juliangarnier/anime)
