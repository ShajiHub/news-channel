# Module 1: HTML and CSS basics

**Learner handout · Days 1 to 4 · NB News course**  
Shaji Creative Labs, Coding for Future program

By the end of this module you can write an HTML page from scratch, style it with an external CSS file, and you have started the NB News home page.

**How to use this handout:** read a section after the class it belongs to, type the examples yourself (do not copy and paste), then do the exercises. The answers are at the end. Lessons and class files: [`curriculum/module-01-html-css-basics`](../../curriculum/module-01-html-css-basics/).

---

## Day 1: Your first web page

**HTML** gives a page its structure. **CSS** gives it its style. HTML is made of **tags**: `<h1>` opens a heading and `</h1>` closes it. Everything between them is the **element**.

A page is a family tree. `<html>` is the parent of `<head>` (information about the page) and `<body>` (what you see).

From class, `week1/day1/first.html`:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Home Page</title>
  </head>
  <body>
    <!-- This is a comment. Inline CSS example -->
    <h1 style="color:#ff0000;background-color:#ffff00;">This is my Home page</h1>
    <h3>This is my Home page</h3>
  </body>
</html>
```

- Headings go from `<h1>` (biggest) to `<h6>`. Paragraphs use `<p>`.
- `<!-- comments -->` are notes for people. The browser ignores them.
- The `style` attribute is **inline CSS**: it styles one element.
- **Tools:** VS Code with the Live Server extension. Right-click the file, **Open with Live Server**, and the page reloads every time you save. In an empty `.html` file, type `!` then Tab and Emmet writes the skeleton for you.

## Day 2: Class, id and where CSS lives

A **selector** says which elements a CSS rule styles.

| Selector | Example | Styles |
|---|---|---|
| Element | `p { }` | every `<p>` |
| Class | `.navWatch { }` | every element with `class="navWatch"` |
| Id | `#news { }` | the one element with `id="news"` |

Use a **class** for many elements and an **id** for one. **Internal CSS** goes in a `<style>` tag in the `<head>`.

When two rules disagree, the stronger one wins. Strongest first: **inline style, id, class, element**.

```html
<style>
  p        { color: black; }
  .intro   { color: blue; }
  #special { color: green; }
</style>
<p class="intro" id="special">Which colour am I?</p>   <!-- green: the id wins -->
```

**NB News:** two nav bars, `<nav class="navWatch">` (black bar, yellow text, WATCH NOW) and `<nav class="navSettings">` (yellow bar, black text: NEWS, WEATHER, FEATURED, VIDEO, LIFESTYLE).

## Day 3: Page structure

Plan a page in boxes before you write code: header, navigation, main content, footer. A `<div>` is a box for a section. Give a section an `id` and you can link straight to it:

```html
<a href="#news">NEWS</a>
...
<div id="news">
  <h2>TOP STORY</h2>
  <img src="assets/bk/newsBG.jpg" alt="Newspaper and a cup of tea">
</div>
```

- Every image needs **`alt` text**. Screen readers read it out, and it shows if the image fails to load.
- Paths always use **forward slashes**: `assets/bk/newsBG.jpg`. Backslashes only work on Windows and break when the site goes online.
- HTML5 also has named boxes: `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`.

## Day 4: Margin, padding, colours and fonts

Every element is a box. **Padding** is space inside the border; **margin** is space outside it.

The shorthand goes clockwise from the top: `margin: 10px 20px 30px 40px` is top 10, right 20, bottom 30, left 40. With two values, `margin: 30px 80px` is top and bottom 30, left and right 80.

**External CSS** keeps all your styles in one file that every page shares:

```html
<link rel="stylesheet" href="css/style.css">
```

- **Colours:** HEX `#e8f22e` or RGB `rgb(232, 242, 46)`. Each pair of HEX digits is red, green and blue.
- **Contrast:** text must stand out from its background. Check with <https://webaim.org/resources/contrastchecker/>.
- **Google Fonts:** add the font's `<link>` to the `<head>`, then use `font-family: "DM Sans", sans-serif;`.
- `<div>` and `<p>` are **block** (they start a new line); `<span>` is **inline** (it stays in the line).

**NB News:** move all CSS to `site/css/style.css`; fonts DM Sans (body) and Jersey 25 (site name); brand colours yellow `#e8f22e`, black `#000000`, blue `#3232c1`.

---

## Common mistakes

- Forgetting to close a tag: everything after it gets the same style.
- Writing `.news` in CSS for `id="news"` (an id needs `#`).
- Backslashes in paths, or spaces in file names.
- Saving the HTML but not the CSS file (VS Code shows a dot on unsaved tabs).

## Exercises

1. Write the full skeleton of a page whose browser tab says `NB News - Home`, with one paragraph showing **NB News**.
2. What does Emmet write when you type `!` and press Tab?
3. A paragraph has `class="intro"` (blue) and `id="special"` (green), and also `style="color: red"`. What colour is it? Remove the inline style: what colour now?
4. Write CSS that makes every element with the class `navWatch` black with yellow text.
5. Write a link that jumps to the section `<div id="feature">` on the same page.
6. What is wrong with `<img src="assets\bk\newsBG.jpg">`? Give two problems.
7. What does `padding: 20px 40px` do?
8. Write the line that links `css/style.css` to a page. Where does it go?
9. **Module test:** make the first letter of a paragraph a large drop cap and its first line red.

## Answers

1.
   ```html
   <!DOCTYPE html>
   <html lang="en">
     <head>
       <meta charset="UTF-8">
       <title>NB News - Home</title>
     </head>
     <body>
       <p>NB News</p>
     </body>
   </html>
   ```
2. The page skeleton: `<!DOCTYPE html>`, `<html>`, `<head>` with `meta` tags and a `<title>`, and an empty `<body>`.
3. Red, because inline style is strongest. Without it, green: an id beats a class.
4. `.navWatch { background-color: black; color: yellow; }`
5. `<a href="#feature">FEATURED</a>`
6. It uses backslashes (breaks online; use `/`), and it has no `alt` text.
7. 20px of space inside the border at the top and bottom, and 40px on the left and right.
8. `<link rel="stylesheet" href="css/style.css">`, inside the `<head>`.
9.
   ```css
   p::first-letter { font-size: 3em; float: left; margin-right: 6px; }
   p::first-line   { color: red; }
   ```

## Check yourself

- [ ] I can write a page skeleton from memory.
- [ ] I know when to use a class and when to use an id, and which rule wins.
- [ ] I can link to a section with `#id` and add images with `alt` text.
- [ ] My NB News home page uses `css/style.css`, the brand colours and Google Fonts.
