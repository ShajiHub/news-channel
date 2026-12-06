# Day 10: Animation, z-index and responsive design

## Goal
Make the site work on a phone, and add some movement.

## Topics
- `@keyframes` and `animation`; `transition` for hover effects
- `z-index`: which positioned element is on top
- Responsive design with `@media only screen and (max-width: 800px) { ... }`
- The `<meta name="viewport">` tag, and why every page needs it
- Testing with the browser's phone view (F12, then the phone icon)
- `@media print` for printed pages

## Class examples
- [`day10/anim.html`](../../class-materials/week1/day10/anim.html): a keyframe animation
- [`day10/zindex-sample.html`](../../class-materials/week1/day10/zindex-sample.html): stacking boxes
- [`day10/resp-sample.html`](../../class-materials/week1/day10/resp-sample.html): media queries for 300px, 800px and print

## Practice
1. In `resp-sample.html`, drag the browser narrower and watch box1 change at 800px and 300px.
2. [`responsive-image.html`](../../practice%20programs%20-%20HTML-CSS/html-css/responsive-image.html) and [`11-Add a-Background-Gradient.html`](../../practice%20programs%20-%20HTML-CSS/html-css/11-Add%20a-Background-Gradient.html)
3. [`8-create-a-tooltip.html`](../../practice%20programs%20-%20HTML-CSS/advanced-html-css/8-create-a-tooltip.html) (uses z-index)

## Build it into NB News
Add a media query for screens up to 800px wide in `css/style.css`:
- `.mainSettings` 95% wide instead of 80%
- the nav links wrap onto two lines with smaller gaps
- a smaller site name and headline
- story photos full width (`.imgBG { width: 100%; }`)
- less padding in the featured section

Check every page in the phone view. Compare with the end of [`site/css/style.css`](../../site/css/style.css).
