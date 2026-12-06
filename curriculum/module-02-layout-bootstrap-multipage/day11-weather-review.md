# Day 11: The weather page and module review

## Goal
Use everything from this module to build a page from a design.

## Topics
- Reading a design and splitting it into boxes before writing code (design idea: <https://www.cp24.com/weather>)
- Bootstrap's `row-cols-*` classes for equal columns
- Bootstrap Icons for weather symbols: `<i class="bi bi-cloud-sun"></i>`
- When to write your own CSS: Bootstrap 5.0 has `row-cols` up to 6, so 7 forecast days need a small media query of your own

## Practice
Pick two from the advanced practice set:
- [`4-table-with-merged-cells.html`](../../practice%20programs%20-%20HTML-CSS/advanced-html-css/4-table-with-merged-cells.html)
- [`5-create-a-modal-popup.html`](../../practice%20programs%20-%20HTML-CSS/advanced-html-css/5-create-a-modal-popup.html) (you will add JavaScript to this in module 3)
- [`3-login-form-with-validation.html`](../../practice%20programs%20-%20HTML-CSS/advanced-html-css/3-login-form-with-validation.html)
- [`7-countdown-timer.html`](../../practice%20programs%20-%20HTML-CSS/advanced-html-css/7-countdown-timer.html)

## Build it into NB News
Build `weather.html`:
1. A black "current weather" panel in a Bootstrap `row`: city, big temperature, "feels like", and a large icon. On a phone the icon goes under the text.
2. A **7-day forecast**: one card per day with the day name, an icon, a short description and the high and low.
3. Put the page's own styles in `css/weather.css`.

The numbers are placeholders for now. In module 3 JavaScript fetches the real forecast from a weather API.

Compare with [`site/weather.html`](../../site/weather.html) and [`site/css/weather.css`](../../site/css/weather.css). Then do the module checkpoint in the [module overview](README.md).
