# Day 3: Page structure and the NB News home page

## Goal
Lay out a full page in sections and link to sections on the same page.

## Topics
- Planning a page: header, navigation, main content, footer
- `<div>` as a box for a section; giving sections an `id`
- Links to a section on the same page: `<a href="#news">`
- Images with `<img src="..." alt="...">` and why `alt` text matters
- Relative paths: `assets/bk/newsBG.jpg`. Always use forward slashes `/`; backslashes only work on Windows and break when the site goes online.

## Class examples
- [`day3/new-web.html`](../../class-materials/week1/day3/new-web.html): a basic website with home and about sections
- [`day3/index.html`](../../class-materials/week1/day3/index.html): the first version of the NB News home page

## Practice
1. [`3-image-with-alternative-text.html`](../../practice%20programs%20-%20HTML-CSS/html/3-image-with-alternative-text.html)
2. [`5-add-a-link.html`](../../practice%20programs%20-%20HTML-CSS/html/5-add-a-link.html) and [`17-add-hyperlink-with-id.html`](../../practice%20programs%20-%20HTML-CSS/html/17-add-hyperlink-with-id.html)
3. [`19-html5-semantic-layout.html`](../../practice%20programs%20-%20HTML-CSS/html/19-html5-semantic-layout.html): the same layout using `<header>`, `<nav>`, `<main>`, `<section>` and `<footer>`

## Build it into NB News
Inside `<main>` add:
- the site name, `<p class="siteName">NB News</p>`
- a `<div id="news">` with the **TOP STORY** title, a big image and a headline link
- a `<div id="feature">` with the **FEATURED** title and a paragraph of placeholder text

Make the NEWS and FEATURED nav links jump to those sections.
