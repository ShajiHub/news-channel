# Day 5: Navigation and multi-page websites

## Goal
Link several pages together, and link to sections inside a page.

## Topics
- The `<nav>` element and a row of links
- Single-page navigation: `href="#news"` jumps to `id="news"`
- Multi-page navigation: `href="weather.html"`, and `href="index.html#news"` to jump to a section on another page
- Sections with `<div>` or `<section>`, and the "holy grail" layout: header, nav, main, sidebar, footer
- A first look at `display: flex`, `display: grid` and `display: inline-block`
- Images: setting `height` and `width`, and `background-size: cover`

## Class examples
- [`day5/index.html`](../../class-materials/week1/day5/index.html), [`day5/weather.html`](../../class-materials/week1/day5/weather.html) and [`day5/gallery.html`](../../class-materials/week1/day5/gallery.html): the site grows from one page to three

## Practice
1. [`7-nav-bar.html`](../../practice%20programs%20-%20HTML-CSS/html-css/7-nav-bar.html): a styled nav bar
2. [`8-two-column-layout.html`](../../practice%20programs%20-%20HTML-CSS/html-css/8-two-column-layout.html)
3. Build a holy grail layout with five coloured boxes: header, nav, main, aside and footer.

## Build it into NB News
1. Create `weather.html`, `gallery.html` and `contact.html` by copying `index.html` and emptying `<main>`.
2. Put the same two nav bars on every page. Use `index.html#news` (not just `#news`) so the links also work from other pages.
3. Mark the current page with `aria-current="page"` and style it in CSS: `.navSettings > a[aria-current="page"]`.

Compare with any page in [`site/`](../../site/).
