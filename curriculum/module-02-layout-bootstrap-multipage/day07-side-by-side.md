# Day 7: Putting things side by side

## Goal
Line up boxes and images in a row, and know four ways to do it.

## Topics
- `display: inline-block`
- `float: left` (older, still seen in many websites)
- `display: table-cell`
- `display: flex` with `justify-content`, `flex-wrap` and `gap`
- `display: grid` with `grid-template-columns`
- Resizing images: `width: 100%`, and `object-fit: cover` so they do not stretch

## Class examples
- [`day7/index.html`](../../class-materials/week1/day7/index.html) with [`day7/css/style.css`](../../class-materials/week1/day7/css/style.css)

## Practice
1. Put three coloured boxes in a row four times, once with each of inline-block, float, table-cell and flex.
2. [`6-grid-layout.html`](../../practice%20programs%20-%20HTML-CSS/html-css/6-grid-layout.html) and [`10-responsive-flexbox-layout.html`](../../practice%20programs%20-%20HTML-CSS/html-css/10-responsive-flexbox-layout.html)
3. [`1-responsive-image-gallery.html`](../../practice%20programs%20-%20HTML-CSS/advanced-html-css/1-responsive-image-gallery.html) and [`image-hover-effect.html`](../../practice%20programs%20-%20HTML-CSS/html-css/image-hover-effect.html)

## Build it into NB News
Build the gallery page with CSS grid:
- `.galleryGrid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 16px; }`
- Each photo in a `<figure>` with a `<figcaption>` placed on the photo with `position: absolute; bottom: 0` (yesterday's lesson)
- Zoom the photo on hover with `transform: scale(1.1)` and `overflow: hidden` on the figure

`auto-fill` makes as many columns as fit, so the gallery works on a phone without a media query. Compare with [`site/gallery.html`](../../site/gallery.html) and [`site/css/gallery_script.css`](../../site/css/gallery_script.css).
