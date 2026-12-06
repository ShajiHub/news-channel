# Day 4: Margin, padding, colours and fonts

## Goal
Control spacing with the box model, move CSS into its own file, and give the site its colours and fonts.

## Topics
- Margin (outside the border) and padding (inside the border)
- Shorthand order: top right bottom left. `margin: 30px 80px` means top and bottom 30px, left and right 80px
- How RGB and HEX colour codes work
- Accessibility: colour contrast between text and background
- External CSS: `<link rel="stylesheet" href="css/style.css">`, and linking more than one CSS file
- Google Fonts: import the font, then use `font-family`
- `<div>` and `<p>` (block) compared with `<span>` (inline); centring text with `text-align: center`

## Class examples
- [`day4/mar-padd.html`](../../class-materials/week1/day4/mar-padd.html) and [`day4/practice-mar-pad.html`](../../class-materials/week1/day4/practice-mar-pad.html)
- [`day4/samp-wesite-structure.html`](../../class-materials/week1/day4/samp-wesite-structure.html)
- [`day4/menu.html`](../../class-materials/week1/day4/menu.html) and [`day4/new-menu.html`](../../class-materials/week1/day4/new-menu.html): menus with dropdowns
- [`day4/index.html`](../../class-materials/week1/day4/index.html) with [`day4/css/style.css`](../../class-materials/week1/day4/css/style.css): NB News with an external stylesheet

## Practice
1. In `practice-mar-pad.html`, give each box a different margin and padding and predict the result before you save.
2. [`Centering-Content.html`](../../practice%20programs%20-%20HTML-CSS/html-css/Centering-Content.html) and [`style-button.html`](../../practice%20programs%20-%20HTML-CSS/html-css/style-button.html)
3. Check your nav bar colours in a contrast checker such as <https://webaim.org/resources/contrastchecker/>.

## Build it into NB News
1. Move everything from your `<style>` tag into `site/css/style.css` and link it.
2. Add the fonts **DM Sans** (body text) and **Jersey 25** (the site name) from Google Fonts.
3. Use the brand colours: yellow `#e8f22e`, black `#000000` and blue `#3232c1` for section titles.
4. Add padding to the top story and featured sections so the text does not touch the edges.

Compare your work with [`site/index.html`](../../site/index.html) and [`site/css/style.css`](../../site/css/style.css).
