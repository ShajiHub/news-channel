# Day 6: Positioning, lists and backgrounds

## Goal
Place an element exactly where you want it with `position`.

## Topics
- `position: relative`: moves the element from where it would be, and becomes the "anchor" for absolute children
- `position: absolute`: placed with `top`, `right`, `bottom`, `left` inside the nearest positioned parent
- `position: fixed`: stays in the same place on the screen while you scroll
- Ordered lists, unordered lists and lists inside lists (sub lists)
- Background images: `background-size: cover`, `no-repeat` and `repeat`

## Class examples
- [`day6/abs-rel.html`](../../class-materials/week1/day6/abs-rel.html): relative, absolute and fixed side by side

## Practice
1. In `abs-rel.html`, remove `position: relative` from the parent box. Where does the absolute box go now, and why?
2. [`2-fixed_navigation_bar.html`](../../practice%20programs%20-%20HTML-CSS/advanced-html-css/2-fixed_navigation_bar.html)
3. [`6-dropdown-menu-with-submenus.html`](../../practice%20programs%20-%20HTML-CSS/advanced-html-css/6-dropdown-menu-with-submenus.html)

## Build it into NB News
1. **Headline on the photo.** Wrap the top story image and headline in `<div class="topStory">`. Give `.topStory` `position: relative` and `.aLink` `position: absolute; bottom: 30px; left: 30px`. Using `top: 580px` instead breaks as soon as the screen size changes.
2. **Back-to-top button.** Make `.topClass` `position: fixed` with `right: 20px; bottom: 20px`, 50px wide and round (`border-radius: 50%`).

Compare with [`site/index.html`](../../site/index.html) and [`site/css/style.css`](../../site/css/style.css).
