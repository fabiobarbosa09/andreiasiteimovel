---
name: progressive-blur
description: Create a layered CSS progressive blur (top or bottom) using multiple backdrop-filter masks for depth and softness. Use when asked for "progressive blur", "gradient blur overlay", or stepped blur masks that fade from an edge of the viewport.
keywords: web-design, ui-design, css, layout, responsive, best-practices
---

This skill guides the creation of smooth, multi-layered CSS progressive blur overlays. The technique uses stacked `backdrop-filter` layers with mask gradients to simulate a natural depth-of-field blur that fades in from the top or bottom of the viewport.

The user provides placement context: top or bottom of screen, desired height, and z-index needs relative to the rest of the UI.

## Workflow

Before providing code:
- **Confirm placement**: top or bottom edge of the viewport.
- **Check height**: how tall the blur area should be (percentage or px).
- **Check z-index**: should sit above content but below modals/dialogs.

Then deliver the snippet with a short usage checklist. Offer only targeted tweaks after delivery (direction, height, blur strength, step count).

## Usage Checklist

- Insert the HTML inside `<body>`, near the top of the DOM.
- Ensure there is real content **behind** the element — `backdrop-filter` blurs what is rendered behind it.
- Set `z-index` above page content but below modals.
- Keep `pointer-events: none` to avoid blocking user interaction.

## Code Reference

### Top blur (fades in from the top)

```html
<div class="gradient-blur">
  <div></div><div></div><div></div><div></div><div></div><div></div>
</div>
<style>
  .gradient-blur {
    position: fixed;
    z-index: 5;
    inset: 0 0 auto 0;
    height: 12%;
    pointer-events: none;
  }

  .gradient-blur > div,
  .gradient-blur::before,
  .gradient-blur::after {
    position: absolute;
    inset: 0;
  }

  .gradient-blur::before {
    content: "";
    z-index: 1;
    backdrop-filter: blur(0.5px);
    mask: linear-gradient(to top,
      rgba(0,0,0,0) 0%, rgba(0,0,0,1) 12.5%,
      rgba(0,0,0,1) 25%, rgba(0,0,0,0) 37.5%);
  }

  .gradient-blur > div:nth-of-type(1) {
    z-index: 2;
    backdrop-filter: blur(1px);
    mask: linear-gradient(to top,
      rgba(0,0,0,0) 12.5%, rgba(0,0,0,1) 25%,
      rgba(0,0,0,1) 37.5%, rgba(0,0,0,0) 50%);
  }

  .gradient-blur > div:nth-of-type(2) {
    z-index: 3;
    backdrop-filter: blur(2px);
    mask: linear-gradient(to top,
      rgba(0,0,0,0) 25%, rgba(0,0,0,1) 37.5%,
      rgba(0,0,0,1) 50%, rgba(0,0,0,0) 62.5%);
  }

  .gradient-blur > div:nth-of-type(3) {
    z-index: 4;
    backdrop-filter: blur(4px);
    mask: linear-gradient(to top,
      rgba(0,0,0,0) 37.5%, rgba(0,0,0,1) 50%,
      rgba(0,0,0,1) 62.5%, rgba(0,0,0,0) 75%);
  }

  .gradient-blur > div:nth-of-type(4) {
    z-index: 5;
    backdrop-filter: blur(8px);
    mask: linear-gradient(to top,
      rgba(0,0,0,0) 50%, rgba(0,0,0,1) 62.5%,
      rgba(0,0,0,1) 75%, rgba(0,0,0,0) 87.5%);
  }

  .gradient-blur > div:nth-of-type(5) {
    z-index: 6;
    backdrop-filter: blur(16px);
    mask: linear-gradient(to top,
      rgba(0,0,0,0) 62.5%, rgba(0,0,0,1) 75%,
      rgba(0,0,0,1) 87.5%, rgba(0,0,0,0) 100%);
  }

  .gradient-blur > div:nth-of-type(6) {
    z-index: 7;
    backdrop-filter: blur(32px);
    mask: linear-gradient(to top,
      rgba(0,0,0,0) 75%, rgba(0,0,0,1) 87.5%,
      rgba(0,0,0,1) 100%);
  }

  .gradient-blur::after {
    content: "";
    z-index: 8;
    backdrop-filter: blur(64px);
    mask: linear-gradient(to top,
      rgba(0,0,0,0) 87.5%, rgba(0,0,0,1) 100%);
  }
</style>
```

### Bottom blur (fades in from the bottom)

```html
<div class="gradient-blur">
  <div></div><div></div><div></div><div></div><div></div><div></div>
</div>
<style>
  .gradient-blur {
    position: fixed;
    z-index: 5;
    inset: auto 0 0 0;
    height: 65%;
    pointer-events: none;
  }

  .gradient-blur > div,
  .gradient-blur::before,
  .gradient-blur::after {
    position: absolute;
    inset: 0;
  }

  .gradient-blur::before {
    content: "";
    z-index: 1;
    backdrop-filter: blur(0.5px);
    mask: linear-gradient(to bottom,
      rgba(0,0,0,0) 0%, rgba(0,0,0,1) 12.5%,
      rgba(0,0,0,1) 25%, rgba(0,0,0,0) 37.5%);
  }

  .gradient-blur > div:nth-of-type(1) {
    z-index: 2;
    backdrop-filter: blur(1px);
    mask: linear-gradient(to bottom,
      rgba(0,0,0,0) 12.5%, rgba(0,0,0,1) 25%,
      rgba(0,0,0,1) 37.5%, rgba(0,0,0,0) 50%);
  }

  .gradient-blur > div:nth-of-type(2) {
    z-index: 3;
    backdrop-filter: blur(2px);
    mask: linear-gradient(to bottom,
      rgba(0,0,0,0) 25%, rgba(0,0,0,1) 37.5%,
      rgba(0,0,0,1) 50%, rgba(0,0,0,0) 62.5%);
  }

  .gradient-blur > div:nth-of-type(3) {
    z-index: 4;
    backdrop-filter: blur(4px);
    mask: linear-gradient(to bottom,
      rgba(0,0,0,0) 37.5%, rgba(0,0,0,1) 50%,
      rgba(0,0,0,1) 62.5%, rgba(0,0,0,0) 75%);
  }

  .gradient-blur > div:nth-of-type(4) {
    z-index: 5;
    backdrop-filter: blur(8px);
    mask: linear-gradient(to bottom,
      rgba(0,0,0,0) 50%, rgba(0,0,0,1) 62.5%,
      rgba(0,0,0,1) 75%, rgba(0,0,0,0) 87.5%);
  }

  .gradient-blur > div:nth-of-type(5) {
    z-index: 6;
    backdrop-filter: blur(16px);
    mask: linear-gradient(to bottom,
      rgba(0,0,0,0) 62.5%, rgba(0,0,0,1) 75%,
      rgba(0,0,0,1) 87.5%, rgba(0,0,0,0) 100%);
  }

  .gradient-blur > div:nth-of-type(6) {
    z-index: 7;
    backdrop-filter: blur(32px);
    mask: linear-gradient(to bottom,
      rgba(0,0,0,0) 75%, rgba(0,0,0,1) 87.5%,
      rgba(0,0,0,1) 100%);
  }

  .gradient-blur::after {
    content: "";
    z-index: 8;
    backdrop-filter: blur(64px);
    mask: linear-gradient(to bottom,
      rgba(0,0,0,0) 87.5%, rgba(0,0,0,1) 100%);
  }
</style>
```

## Customization Knobs

| Property   | How to adjust                                      |
|------------|----------------------------------------------------|
| Direction  | Flip `to top` ↔ `to bottom` in all mask gradients |
| Height     | Change `.gradient-blur` height (% or px)           |
| Strength   | Scale blur values: `0.5px → 64px`                  |
| Smoothness | Add or remove `<div>` layers + matching CSS steps  |

## Common Pitfalls

- `backdrop-filter` requires real content behind it — it won't blur a flat `background-color`.
- High blur values (32px+) are GPU-intensive; reduce step count on performance-sensitive builds.
- Never remove `pointer-events: none` — it will block clicks on content beneath.
- Some browsers require `-webkit-backdrop-filter` as a fallback.

## Questions to Ask When Specs Are Missing

- Should the blur start from the top or the bottom?
- How tall should the blur area be?
- Is performance a concern (mobile / low-end devices)?
