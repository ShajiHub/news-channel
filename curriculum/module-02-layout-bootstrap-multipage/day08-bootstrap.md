# Day 8: Bootstrap, shadows and image over text

## Goal
Add a CSS library to a page and build a responsive layout with its grid and cards.

## Topics
- Third-party CSS from a CDN: Bootstrap 5 and Bootstrap Icons (or Font Awesome)
- Bootstrap spacing classes: `m-3`, `p-2`, `mt-4`, `mb-3`, `my-4` (<https://getbootstrap.com/docs/5.0/utilities/spacing/>)
- The grid: `container`, `row`, `col-12 col-sm-6 col-lg-3` means 1 per row on a phone, 2 on a tablet, 4 on a laptop
- Cards, buttons and the footer example from <https://getbootstrap.com/docs/5.0/examples/>
- `box-shadow` and `text-shadow`
- Text on top of an image, and a simple submenu

## Class examples
- [`day8/box-sd-sample.html`](../../class-materials/week1/day8/box-sd-sample.html): box shadows
- [`day8/imge-over-text.html`](../../class-materials/week1/day8/imge-over-text.html): text over an image
- [`day8/sub-menu.html`](../../class-materials/week1/day8/sub-menu.html): a submenu
- [`day8/conic-gradient-sample.html`](../../class-materials/week1/day8/conic-gradient-sample.html)
- [`day8/index.html`](../../class-materials/week1/day8/index.html): NB News with the Bootstrap footer

## Practice
1. [`12-css-card.html`](../../practice%20programs%20-%20HTML-CSS/html-css/12-css-card.html): build a card with plain CSS, then build the same card with Bootstrap classes. Which was faster?
2. [`9-animated-button.html`](../../practice%20programs%20-%20HTML-CSS/html-css/9-animated-button.html)

## Build it into NB News
1. Add Bootstrap and Bootstrap Icons to every page's `<head>`, and the Bootstrap footer to every page.
2. **Watch out:** Bootstrap already has a class called `.container`. If your own CSS also defines `.container`, the footer layout breaks. Give your own classes your own names (NB News uses `.storyGrid`).
3. Fill the news section with four Bootstrap cards (World, Sports, Entertainment, Lifestyle) in a `row g-4`, each `col-12 col-sm-6 col-lg-3`, with a shadow that lifts on hover.

Compare with the `#newsDiv` section of [`site/index.html`](../../site/index.html).
