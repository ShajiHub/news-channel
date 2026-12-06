# Module 2: Layout, Bootstrap and multi-page sites

**Learner handout · Days 5 to 11 · NB News course**  
Shaji Creative Labs, Coding for Future program

By the end of this module NB News is a multi-page website that works on a phone and a laptop: home, weather, gallery, contact and sign-up pages linked by one navigation bar.

**How to use this handout:** read a section after its class, type the examples yourself, then do the exercises. Answers are at the end. Lessons and class files: [`curriculum/module-02-layout-bootstrap-multipage`](../../curriculum/module-02-layout-bootstrap-multipage/).

---

## Day 5: Navigation and multi-page websites

- `href="weather.html"` opens another page.
- `href="#news"` jumps to `id="news"` **on this page only**.
- `href="index.html#news"` jumps to the news section of the home page **from any page**. Use this form in a nav bar that appears on every page.
- Mark the current page with `aria-current="page"` so screen readers announce it, and style it:

```css
.navSettings > a[aria-current="page"] { text-decoration: underline; }
```

The "holy grail" layout has five boxes: header, nav, main, aside (sidebar) and footer.

## Day 6: Positioning

| Value | What it does |
|---|---|
| `relative` | Moves from where it would be. Also becomes the **anchor** for absolute children. |
| `absolute` | Placed with `top`, `right`, `bottom`, `left` inside the nearest positioned parent. |
| `fixed` | Stays in the same place on the screen while you scroll. |

**NB News, headline on the photo:**

```css
.topStory { position: relative; }
.aLink    { position: absolute; bottom: 30px; left: 30px; }
```

Use `bottom: 30px`, not `top: 580px`: a fixed `top` breaks as soon as the screen size changes.

**Back-to-top button:** `position: fixed; right: 20px; bottom: 20px; width: 50px; height: 50px; border-radius: 50%;`

Backgrounds: `background-size: cover` fills the box; `no-repeat` and `repeat` control tiling.

## Day 7: Putting things side by side

Four ways to put boxes in a row: `display: inline-block`, `float: left` (old, still common), `display: table-cell`, and `display: flex`. **Flexbox** is the modern choice for one row or column (`justify-content`, `flex-wrap`, `gap`). **Grid** handles rows and columns together.

**NB News gallery:**

```css
.galleryGrid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 16px;
}
.galleryGrid figure     { position: relative; overflow: hidden; }
.galleryGrid img        { width: 100%; object-fit: cover; transition: transform 0.3s; }
.galleryGrid img:hover  { transform: scale(1.1); }
.galleryGrid figcaption { position: absolute; bottom: 0; }
```

`auto-fill` makes as many 250px columns as fit, so the gallery works on a phone with no media query. `object-fit: cover` stops photos from stretching.

## Day 8: Bootstrap

Bootstrap is a CSS library loaded from a CDN. Its classes do the work for you.

- **Spacing:** `m-3` (margin), `p-2` (padding), `mt-4` (margin top), `my-4` (top and bottom).
- **Grid:** a `container` holds `row`s; a row holds columns. `col-12 col-sm-6 col-lg-3` means 1 card per row on a phone, 2 on a tablet, 4 on a laptop (12 columns in total).
- **Components:** cards, buttons, the footer example from <https://getbootstrap.com/docs/5.0/examples/>.
- **Bootstrap Icons:** `<i class="bi bi-cloud-sun"></i>`.
- **Watch out:** Bootstrap already has `.container`. If your own CSS also defines `.container`, layouts break. Name your classes your own way (NB News uses `.storyGrid`).

Shadows: `box-shadow: 0 4px 12px rgba(0,0,0,0.2);` and `text-shadow: 2px 2px 4px black;`.

## Day 9: Forms and maps

```html
<form action="#" method="post">
  <label for="fname">First name</label>
  <input type="text" id="fname" name="first_name" required>
  <label for="email">Email</label>
  <input type="email" id="email" name="email" required>
  <button type="submit">Send</button>
</form>
```

- `<label for="x">` matches `<input id="x">`: clicking the label focuses the box, and screen readers read the label.
- `name` is what the server receives, so every field needs its own.
- **GET** puts the data in the address bar (fine for searches). **POST** sends it inside the request (use it for anything private or that changes data).
- `required` and `type="email"` switch on the browser's own checks.
- A Google map is an `<iframe>` from Google Maps, **Share**, **Embed a map**.

## Days 10 and 11: Animation, responsive design, the weather page

- `@keyframes` plus `animation` move things; `transition` smooths a hover change.
- `z-index` decides which positioned element is on top (a higher number is closer to you).
- Every page needs `<meta name="viewport" content="width=device-width, initial-scale=1.0">`, or phones show a tiny desktop page.
- Media queries apply rules only on small screens:

```css
@media only screen and (max-width: 800px) {
  .mainSettings { width: 95%; }
  .imgBG        { width: 100%; }
}
```

- Test with F12, then the phone icon.
- **Weather page:** read the design (<https://www.cp24.com/weather>) and split it into boxes first. Bootstrap's `row-cols-*` gives equal columns, but only up to 6, so 7 forecast days need a small media query of your own.

---

## Common mistakes

- Using `#news` in a nav bar shared by every page (it only works on the home page).
- An absolute element flying to the corner of the page because its parent has no `position: relative`.
- Defining your own `.container` on a Bootstrap page.
- Forgetting the viewport meta tag.

## Exercises

1. From `gallery.html`, write the link that opens the home page at the top story section `id="news"`.
2. An absolute box has `top: 0; right: 0` but sits in the top-right corner of the whole page, not its card. Why, and what is the fix?
3. Write a CSS grid with three equal columns and a 20px gap.
4. What does `col-12 col-md-4` mean for a phone and a laptop?
5. Why does each input need both an `id` and a `name`?
6. Should a contact form use GET or POST? Why?
7. Write a media query that hides `.sideAds` on screens up to 600px wide.
8. Two positioned boxes overlap. How do you bring the second one to the front?
9. **Checkpoint:** list four things to check on every page before the module is done.

## Answers

1. `<a href="index.html#news">NEWS</a>`
2. Its parent is not positioned, so it is placed inside the nearest positioned ancestor (or the page). Add `position: relative` to the card.
3. `.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }`
4. On a phone each item takes all 12 columns (one per row); from medium screens up each takes 4 of 12 (three per row).
5. The `id` connects the `<label for>` to the input; the `name` is the key the server receives with the value.
6. POST. It does not show the message and email in the address bar or the browser history, and it is meant for sending data.
7. `@media only screen and (max-width: 600px) { .sideAds { display: none; } }`
8. Give it a higher `z-index` than the first (both must be positioned).
9. Every link works (including from other pages); nothing overflows in the phone view; colours and fonts match on every page; images have `alt` text and the viewport meta tag is present.

## Check yourself

- [ ] All NB News pages share one nav bar, and the current page is marked.
- [ ] I can place an element with relative and absolute positioning.
- [ ] I can build a row with Flexbox and a gallery with Grid.
- [ ] I can build a responsive card row with the Bootstrap grid.
- [ ] My contact form has labels, names and a map; my site works in the phone view.
