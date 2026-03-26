---
name: css-border-gradient
description: Create and apply CSS gradient borders using a pseudo-element mask (the .border-gradient::before technique), including Tailwind-friendly usage and customization of angle, colors, border thickness, and radius. Use when asked for gradient borders, border glow, or the specific mask-composite border gradient snippet.
keywords: css, web-design, ui-design, best-practices
---

This skill delivers the `::before` pseudo-element mask technique for CSS gradient borders — a clean, no-extra-element approach that works in plain CSS and Tailwind.

## Workflow

1. Confirm environment (plain CSS vs. Tailwind) and gather missing specs (border radius, thickness, angle, colors).
2. Provide the baseline snippet and usage checklist.
3. Offer focused tweaks only — change angle, colors, thickness, or radius. Avoid redesigning the component.

## Baseline Snippet

```css
.border-gradient {
  position: relative;
}

.border-gradient::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: 10px;
  padding: 1px; /* border thickness */
  -webkit-mask:
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  background: linear-gradient(
    225deg,
    rgba(255, 255, 255, 0.0)  0%,
    rgba(255, 255, 255, 0.2) 50%,
    rgba(255, 255, 255, 0.0) 100%
  );
  pointer-events: none;
}
```

## Usage Checklist

- Insert the snippet in global CSS or the page `<head>`.
- Add the `border-gradient` class to the target element.
- Remove any existing `border` styles from that element.
- Match the element's `border-radius` to the pseudo-element's `border-radius`.

## Tailwind Example

```html
<div class="border-gradient rounded-lg before:rounded-lg">
  ...
</div>
```

If the project uses Tailwind layers, wrap the class in `@layer utilities` to ensure proper purge behavior.

## Customization Knobs

| Property  | How to adjust                                        |
|-----------|------------------------------------------------------|
| Thickness | Change `padding` (e.g. `2px`, `3px`)                |
| Radius    | Change `border-radius` / `before:rounded-*`          |
| Angle     | Change the gradient angle (e.g. `135deg`, `90deg`)  |
| Colors    | Adjust `rgba(...)` stops to match the theme          |

### Examples

**Thicker border, sharper angle:**
```css
padding: 2px;
background: linear-gradient(135deg, #7c3aed, #2563eb);
```

**Subtle glow on dark background:**
```css
background: linear-gradient(
  180deg,
  rgba(255, 255, 255, 0.0)  0%,
  rgba(255, 255, 255, 0.15) 50%,
  rgba(255, 255, 255, 0.0) 100%
);
```

**Colorful brand gradient:**
```css
background: linear-gradient(225deg, #f97316, #ec4899, #8b5cf6);
```

## Common Pitfalls

- **Mismatched radius**: The element and `::before` must share the same `border-radius`, or the corners will clip incorrectly.
- **Existing border conflict**: Remove any `border` on the element — it will layer on top and create a double border.
- **Tailwind purge**: If the class is only set dynamically (e.g. via JS), add it to `safelist` in `tailwind.config.js`.
- **Browser support**: `-webkit-mask-composite: xor` is required for Safari; `mask-composite: exclude` covers modern browsers. Always include both.

## Questions to Ask When Specs Are Missing

- What border radius and thickness do you want?
- What gradient angle and colors should it use?
- Is this for light mode, dark mode, or both?
- Plain CSS or Tailwind project?
