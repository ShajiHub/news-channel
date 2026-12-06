// Slide content for the six NB News module decks.
// All teaching content comes from Shaji Creative Labs' curriculum and class files in ShajiHub/news-channel.

module.exports = [
// ───────────────────────────── MODULE 1 ─────────────────────────────
{
  num: 1, slug: "module-01-html-css-basics", title: "HTML and CSS basics", days: "Days 1 to 4",
  tagline: "Write a web page from scratch, style it, and start the NB News home page",
  roadmap: [
    ["Day 1", "Your first web page", "index.html with the site name"],
    ["Day 2", "Class, id and where CSS lives", "The two nav bars"],
    ["Day 3", "Page structure", "Top story and featured sections"],
    ["Day 4", "Margin, padding, colours, fonts", "style.css, Google Fonts, brand colours"],
  ],
  slides: [
    { type: "section", label: "Day 1", title: "Your first web page", sub: "Create an HTML file, open it with Live Server, and style text with inline CSS" },
    { type: "concept", title: "HTML is the structure, CSS is the style",
      bullets: ["HTML is made of tags: `<h1>` opens, `</h1>` closes", "A page is a family tree: `<html>` is the parent of `<head>` and `<body>`", "Headings go from `<h1>` (biggest) to `<h6>`", "Comments `<!-- like this -->` are notes the browser ignores", "Inline CSS uses the `style` attribute"],
      code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>Home Page</title>
  </head>
  <body>
    <!-- inline CSS example -->
    <h1 style="color:#ff0000;
        background-color:#ffff00;">
      This is my Home page</h1>
    <h3>This is my Home page</h3>
  </body>
</html>`, caption: "From class: week1/day1/first.html",
      notes: "Open first.html with Live Server. Point out the parent and child structure, then change the colours live so learners see the page update on save." },
    { type: "cards", title: "Set up your tools once",
      cards: [["VS Code", "The editor we use all course. Pick a theme you like."], ["Live Server", "Right-click the file, Open with Live Server. The page reloads every time you save."], ["Emmet", "Type ! then Tab in an empty .html file to get the whole page skeleton."]],
      notes: "Do this together before writing any code. Check every learner has Live Server running." },
    { type: "section", label: "Day 2", title: "Class, id and where CSS lives", sub: "Target elements with selectors, and know which rule wins" },
    { type: "concept", title: "Three kinds of selector",
      bullets: ["Element: `p { }` styles every paragraph", "Class: `.navWatch { }` for many elements", "Id: `#news { }` for one element only", "Internal CSS lives in a `<style>` tag in the `<head>`", "Strongest first: inline, id, class, element"],
      code: `<style>
  p        { color: black; }
  .intro   { color: blue; }
  #special { color: green; }
</style>

<p>Black text</p>
<p class="intro">Blue text</p>
<p class="intro" id="special">
  Green text: the id wins
</p>`, caption: "Practice: week1/day2/practice-id-class.html",
      notes: "Ask: a paragraph has both a class and an id that set different colours. Which wins and why? Then show inline style beating both." },
    { type: "build", title: "Build it: the NB News nav bars",
      steps: ["Add `<nav class=\"navWatch\">` with a WATCH NOW link", "Add `<nav class=\"navSettings\">` with NEWS, WEATHER, FEATURED, VIDEO, LIFESTYLE", "Style them in a `<style>` tag: black bar with yellow text on top, yellow bar with black text below"],
      notes: "This is the first piece of the project brief: connect all pages with a navigation bar." },
    { type: "section", label: "Day 3", title: "Page structure", sub: "Lay out a full page in sections and link to sections on the same page" },
    { type: "concept", title: "Plan the page in boxes",
      bullets: ["Header, navigation, main content, footer", "A `<div>` is a box for a section; give it an `id`", "`<a href=\"#news\">` jumps to `id=\"news\"`", "Every `<img>` needs `alt` text for screen readers", "Paths always use forward slashes: `assets/bk/newsBG.jpg`"],
      code: `<main>
  <p class="siteName">NB News</p>

  <div id="news">
    <h2>TOP STORY</h2>
    <img src="assets/bk/newsBG.jpg"
         alt="Newspaper and tea">
    <a href="#">Headline</a>
  </div>

  <div id="feature">
    <h2>FEATURED</h2>
    <p>Placeholder text...</p>
  </div>
</main>`, caption: "From class: week1/day3/index.html",
      notes: "Backslashes only work on Windows and break when the site goes online. Make this a habit on day 3 so GitHub Pages works in module 3." },
    { type: "section", label: "Day 4", title: "Margin, padding, colours and fonts", sub: "Control spacing, move CSS into its own file, and add the brand" },
    { type: "compare", title: "Margin is outside, padding is inside",
      left: ["Margin", ["Space outside the border", "Pushes other boxes away", "`margin: 30px 80px` is top and bottom 30px, left and right 80px"]],
      right: ["Padding", ["Space inside the border", "Keeps text off the edges", "Shorthand order: top, right, bottom, left (clockwise)"]],
      notes: "Use practice-mar-pad.html. Ask learners to predict the result before they save." },
    { type: "concept", title: "External CSS and Google Fonts",
      bullets: ["Move every rule into `css/style.css` and link it", "One stylesheet can serve every page", "Import a Google Font, then use `font-family`", "Brand colours: yellow `#e8f22e`, black `#000000`, blue `#3232c1`", "Check text and background contrast with a contrast checker"],
      code: `<head>
  <link rel="stylesheet"
        href="css/style.css">
</head>

/* css/style.css */
body {
  font-family: "DM Sans", sans-serif;
}
.siteName {
  font-family: "Jersey 25";
  text-align: center;
}`, caption: "Compare with site/index.html and site/css/style.css",
      notes: "Block (div, p) compared with inline (span). Show text-align: center on the site name." },
    { type: "practice", title: "Practice",
      items: ["Finish practice-id-class.html so every comment's instruction works", "Build the page skeleton yourself in 1-structure.html, then add an inline style", "Give each box in practice-mar-pad.html a different margin and padding; predict first", "Module test: a paragraph with a capital drop cap (`::first-letter`) and a red first line (`::first-line`)"],
      notes: "The module test comes from the Practice Test document." },
    { type: "recap", title: "Module 1 recap",
      items: ["HTML gives structure, CSS gives style", "Element, class and id selectors; inline beats id beats class beats element", "Sections with ids, same-page links, images with alt text", "Margin outside, padding inside; external CSS, Google Fonts and brand colours"],
      next: "Next: Module 2, layout, Bootstrap and multi-page sites" },
  ],
},

// ───────────────────────────── MODULE 2 ─────────────────────────────
{
  num: 2, slug: "module-02-layout-bootstrap-multipage", title: "Layout, Bootstrap and multi-page sites", days: "Days 5 to 11",
  tagline: "Turn NB News into a multi-page website that works on a phone and a laptop",
  roadmap: [
    ["Day 5", "Navigation and multi-page sites", "Every page in one nav bar"],
    ["Day 6", "Positioning", "Headline on the photo, back-to-top"],
    ["Day 7", "Side by side", "The gallery with CSS grid"],
    ["Day 8", "Bootstrap", "News cards"],
    ["Day 9", "Forms and maps", "The contact page"],
    ["Day 10", "Animation and responsive", "Works on a phone"],
    ["Day 11", "Weather page and review", "7-day forecast"],
  ],
  slides: [
    { type: "section", label: "Day 5", title: "Navigation and multi-page websites", sub: "Link several pages together, and link to sections inside a page" },
    { type: "concept", title: "One nav bar for every page",
      bullets: ["`href=\"weather.html\"` goes to another page", "`href=\"index.html#news\"` jumps to a section on another page", "Copy the same two nav bars onto every page", "Mark where you are with `aria-current=\"page\"`"],
      code: `<nav class="navSettings">
  <a href="index.html#news">NEWS</a>
  <a href="weather.html"
     aria-current="page">WEATHER</a>
  <a href="gallery.html">GALLERY</a>
  <a href="contact.html">CONTACT</a>
</nav>

.navSettings > a[aria-current="page"] {
  text-decoration: underline;
}`, caption: "From class: week1/day5 (index, weather, gallery)",
      notes: "Why index.html#news and not #news? Because #news only works on the page that has the section." },
    { type: "section", label: "Day 6", title: "Positioning, lists and backgrounds", sub: "Place an element exactly where you want it" },
    { type: "cards", title: "Three kinds of position",
      cards: [["relative", "Moves from where it would be, and becomes the anchor for absolute children."], ["absolute", "Placed with top, right, bottom, left inside the nearest positioned parent."], ["fixed", "Stays in the same place on the screen while you scroll."]],
      notes: "Use abs-rel.html. Remove position: relative from the parent and ask where the absolute box goes now." },
    { type: "concept", title: "Build it: headline on the photo",
      bullets: ["Wrap the image and headline in `.topStory`", "Parent `position: relative`, headline `position: absolute`", "Use `bottom: 30px`, not `top: 580px`, so it survives a screen size change", "Back-to-top button: `position: fixed` and `border-radius: 50%`"],
      code: `.topStory { position: relative; }

.aLink {
  position: absolute;
  bottom: 30px;
  left: 30px;
}

.topClass {
  position: fixed;
  right: 20px; bottom: 20px;
  width: 50px; height: 50px;
  border-radius: 50%;
}`, caption: "Compare with site/css/style.css" },
    { type: "section", label: "Day 7", title: "Putting things side by side", sub: "Line up boxes and images in a row, four different ways" },
    { type: "compare", title: "Flexbox for a row, grid for a gallery",
      left: ["display: flex", ["One direction: a row or a column", "`justify-content`, `flex-wrap`, `gap`", "Also seen: `inline-block`, `float`, `table-cell`"]],
      right: ["display: grid", ["Rows and columns together", "`grid-template-columns: repeat(auto-fill, minmax(250px, 1fr))`", "auto-fill makes as many columns as fit, no media query needed"]],
      notes: "Practice: three coloured boxes in a row four times, once each with inline-block, float, table-cell and flex." },
    { type: "section", label: "Day 8", title: "Bootstrap, shadows and image over text", sub: "Add a CSS library and build a responsive layout with its grid and cards" },
    { type: "concept", title: "The Bootstrap grid",
      bullets: ["Load Bootstrap 5 and Bootstrap Icons from a CDN", "Spacing classes: `m-3`, `p-2`, `mt-4`, `my-4`", "`col-12 col-sm-6 col-lg-3`: 1 per row on a phone, 2 on a tablet, 4 on a laptop", "Watch out: Bootstrap already has `.container`. Name your own classes your own way"],
      code: `<div class="row g-4">
  <div class="col-12 col-sm-6 col-lg-3">
    <div class="card h-100 newsCard">
      <img src="assets/bk/newsBG.jpg"
           class="card-img-top" alt="">
      <div class="card-body">
        <h5 class="card-title">WORLD</h5>
        <p class="card-text">...</p>
      </div>
    </div>
  </div>
  <!-- Sports, Entertainment, Lifestyle -->
</div>`, caption: "Compare with #newsDiv in site/index.html",
      notes: "Build the 12-css-card practice in plain CSS, then the same card with Bootstrap. Which was faster?" },
    { type: "section", label: "Day 9", title: "Forms and maps", sub: "Build a form the browser can check, and embed a Google map" },
    { type: "concept", title: "A form that works for everyone",
      bullets: ["`<label for>` matches `<input id>`: click the label to focus", "The `name` is what the server receives", "Types: `text`, `email`, `password`, `<textarea>`", "`required` turns on the browser's own checks", "A map is an `<iframe>` from Google Maps, Share, Embed"],
      code: `<form action="#" method="post">
  <label for="fname">First name</label>
  <input type="text" id="fname"
         name="first_name" required>

  <label for="email">Email</label>
  <input type="email" id="email"
         name="email" required>

  <label for="msg">Message</label>
  <textarea id="msg" name="message"></textarea>
  <button type="submit">Send</button>
</form>`, caption: "Compare with site/contact.html",
      notes: "GET puts the data in the address bar; POST sends it in the request body. A contact form does not need a password field." },
    { type: "section", label: "Days 10 and 11", title: "Responsive design and the weather page", sub: "Make the site work on a phone, add movement, and build a page from a design" },
    { type: "concept", title: "One site, every screen",
      bullets: ["Every page needs `<meta name=\"viewport\">`", "`@media` rules apply only below a width", "Test with F12, then the phone icon", "`@keyframes`, `transition` and `z-index` for movement and stacking", "7 forecast days need a small media query of your own"],
      code: `@media only screen and (max-width: 800px) {
  .mainSettings { width: 95%; }
  .navSettings  { flex-wrap: wrap; gap: 8px; }
  .siteName     { font-size: 3rem; }
  .imgBG        { width: 100%; }
}

<i class="bi bi-cloud-sun"></i>`, caption: "From class: day10/resp-sample.html",
      notes: "Weather design idea: cp24.com/weather. The numbers are placeholders until module 3 fetches real data." },
    { type: "practice", title: "Practice",
      items: ["Build a holy grail layout: header, nav, main, aside and footer in five colours", "6-grid-layout.html and 1-responsive-image-gallery.html", "Build a card in plain CSS, then the same card with Bootstrap", "Two from the advanced set: table with merged cells, modal popup, login form, countdown timer"] },
    { type: "recap", title: "Module 2 checkpoint",
      items: ["Open every page on a laptop and in the phone view", "Every link works, including index.html#news from other pages", "Nothing overflows the screen", "Colours and fonts match on every page"],
      next: "Next: Module 3, forms and JavaScript" },
  ],
},

// ───────────────────────────── MODULE 3 ─────────────────────────────
{
  num: 3, slug: "module-03-forms-javascript", title: "Forms and JavaScript", days: "Days 12 to 16",
  tagline: "Add behaviour: greet the visitor, build cards from data, and check forms as you type",
  roadmap: [
    ["Day 12", "Variables and data types", "Footer year"],
    ["Day 13", "If and template literals", "A greeting"],
    ["Day 14", "Switch and functions", "Dark theme"],
    ["Day 15", "Loops, arrays, events", "Cards from data, login modal"],
    ["Day 16", "Form validation", "Live sign-up checks"],
    ["Bonus", "Live weather with fetch", "Real forecast"],
  ],
  slides: [
    { type: "section", label: "Day 12", title: "What JavaScript is", sub: "Run JavaScript, store values in variables, and print them" },
    { type: "cards", title: "Three languages, three jobs",
      cards: [["HTML", "The structure: headings, sections, forms."], ["CSS", "The styling: colours, spacing, layout."], ["JavaScript", "The behaviour: checks forms, calls APIs, runs games, and even servers with Node.js."]],
      notes: "Three ways to run it: the browser console (F12), a <script> tag, or a .js file with the Code Runner extension." },
    { type: "concept", title: "Variables and data types",
      bullets: ["`let` for values that change, `const` for values that do not", "`var` is the older way; you will see it in old code", "Types: string, number, boolean; check with `typeof`", "`\"5\" + 5` is `\"55\"` but `5 + 5` is `10`", "JavaScript is case sensitive"],
      code: `let first_name = "John";
console.log("Hello", first_name);

let a = 100;
let b = 200;
let c = a + b;
let isValid = true;

const PI = 3.14;
// PI = 767.9  is not allowed

console.log("a + b is", c);`, caption: "From class: Jan 2025 day12-javascript/1-javascript-intro.js",
      notes: "Build it into NB News: script.js puts the current year in the footer with new Date().getFullYear(). Ask why the script tag goes at the end of the body." },
    { type: "section", label: "Day 13", title: "If, template literals and user input", sub: "Make decisions in code and build text from variables" },
    { type: "concept", title: "Build it: a greeting under the site name",
      bullets: ["`if`, `else if`, `else` choose one path", "`===` checks value and type; `==` only value", "Template literals: `` `Hello ${name}` ``", "Input with `prompt()` or from an input field as you type"],
      code: `function getGreeting(hour) {
  if (hour < 12) {
    return "Good morning";
  } else if (hour < 18) {
    return "Good afternoon";
  } else {
    return "Good evening";
  }
}
const now = new Date();
greeting.textContent =
  \`\${getGreeting(now.getHours())}!\`;`, caption: "Compare with site/js/home.js" },
    { type: "section", label: "Day 14", title: "Switch, logic and functions", sub: "Choose between many options, combine conditions, and package code" },
    { type: "concept", title: "switch, and functions that return",
      bullets: ["`switch` compares one value against many `case`s", "Do not forget `break`", "`switch (true)` handles ranges", "Logic: `&&` and, `||` or, `!` not", "Functions take parameters and `return` a result; arrow functions `() => {}`"],
      code: `let dayNumber = 3;

switch (dayNumber) {
  case 1:
    console.log("Today is Monday");
    break;
  case 2:
    console.log("Today is Tuesday");
    break;
  case 3:
    console.log("Today is Wednesday");
    break;
}`, caption: "From class: Jan 2025 day14-javascript/switch-sample.js" },
    { type: "build", title: "Build it: a dark theme that remembers",
      steps: ["`applyTheme(theme)` toggles the `dark-theme` class on `<body>` and swaps the moon and sun icon", "On load: `applyTheme(localStorage.getItem(\"nbTheme\") || \"light\")`", "On click: save the new theme with `localStorage.setItem`, then apply it", "Add `body.dark-theme` rules to style.css. Change page: is it still dark?"],
      notes: "From class: week1/day14-js/js-games/toggle-theme-with-local-storage.html" },
    { type: "section", label: "Day 15", title: "Loops, arrays and events", sub: "Repeat code, keep lists in arrays, and react to the user" },
    { type: "concept", title: "Build it: news cards from data",
      bullets: ["An array of objects is like a small JSON file", "`for...of` visits each story", "`createElement`, `innerHTML`, `appendChild` build the page", "Add a fifth story to the array: a fifth card appears"],
      code: `const stories = [
  { "category": "World",
    "title": "Leaders meet to talk..." },
  { "category": "Sports",
    "title": "Local team wins..." }
];

for (const story of stories) {
  const col = document.createElement("div");
  col.className = "col-12 col-sm-6 col-lg-3";
  col.innerHTML = \`<h5>\${story.title}</h5>\`;
  cardRow.appendChild(col);
}`, caption: "Compare with site/js/news-data.js and home.js" },
    { type: "cards", title: "Events: react to what the user does",
      cards: [["click and mouseover", "Buttons, menus, the login link, a random colour on hover."], ["input, change, keydown", "Read a field as the user types, or react to a key like Escape."], ["focus, blur, submit", "Check a field when the user leaves it; stop a form with event.preventDefault()."]],
      notes: "There are 20 event demos in class-materials/module-03-javascript/events-javascript. The login modal uses a show class with display: flex and z-index: 1000." },
    { type: "section", label: "Day 16", title: "Form validation with RegEx", sub: "Check a form before it is sent, with helpful messages while the user types" },
    { type: "concept", title: "Build it: live sign-up checks",
      bullets: ["A RegEx is a pattern: `/[A-Z]/.test(value)`", "One function per rule, returning a message or `\"\"`", "On `blur`: red or green border", "On `submit`: list every error and `preventDefault()`", "Eye button: switch `type=\"password\"` and `type=\"text\"`"],
      code: `function checkEmail(value) {
  const emailPattern =
    /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,6}$/;
  return emailPattern.test(value)
    ? "" : "Enter a valid email.";
}

function checkName(value, label) {
  return value.trim() === ""
    ? \`\${label} is required.\` : "";
}`, caption: "Compare with site/js/signup.js; email-regex-breakdown.txt",
      notes: "Walk through the email pattern piece by piece with email-regex-breakdown.txt from the Jan 2025 class." },
    { type: "concept", title: "Bonus: live weather with fetch",
      bullets: ["An API sends data as JSON", "`fetch(url)` then `await response.json()` inside an `async` function", "`try` and `catch` keep the page working if the internet fails", "Open-Meteo is free and needs no API key"],
      code: `async function loadWeather() {
  try {
    const response = await fetch(url);
    const data = await response.json();
    data.daily.time.forEach((day, i) => {
      // build one forecast card
    });
  } catch (error) {
    message.textContent =
      "Showing sample weather";
  }
}`, caption: "Compare with site/js/weather.js" },
    { type: "practice", title: "Practice",
      items: ["In the console, explain `\"5\" + 5` and `5 + 5` with `typeof`", "Ask for a mark with `prompt()` and show A, B, C or fail with if / else if", "Rewrite calculator.js with a switch on the operator", "Write a pattern for a Canadian postal code like `M4G 3E5`", "Module test: build a modal with JavaScript using `z-index` and `display`"] },
    { type: "recap", title: "Module 3 recap",
      items: ["Variables, types, if, switch and functions", "Arrays of objects and loops build the page from data", "Events and localStorage make the site interactive", "RegEx checks forms in the browser; fetch brings in live data"],
      next: "Next: Module 4, Python. Put the site on GitHub Pages first" },
  ],
},

// ───────────────────────────── MODULE 4 ─────────────────────────────
{
  num: 4, slug: "module-04-python", title: "Python", days: "Days 17 to 20",
  tagline: "Write programs that run on your computer: a readers' poll and a news desk that updates the website",
  roadmap: [
    ["Day 17", "Setup, variables, print", "An NB News banner"],
    ["Day 18", "If, while, dictionaries", "The readers' poll"],
    ["Day 19", "For loops and functions", "News desk functions"],
    ["Day 20", "Modules and a menu", "News desk updates the site"],
    ["Bonus", "Flask", "A bridge to Django"],
  ],
  slides: [
    { type: "section", label: "Day 17", title: "Python: setup, variables and print", sub: "Run a Python file, store values in variables, and print them" },
    { type: "compare", title: "Python next to JavaScript",
      left: ["JavaScript", ["`let name = \"Raj\";`", "camelCase names", "`` `Hello ${name}` ``", "`{ }` mark blocks", "Runs in the browser"]],
      right: ["Python", ["`name = \"Raj\"`", "snake_case names", "`f\"Hello {name}\"`", "Indentation marks blocks", "Runs on your computer: `python first.py`"]],
      notes: "Install Python from python.org and tick Add python.exe to PATH on Windows. Check with python --version." },
    { type: "concept", title: "Build it: the NB News banner",
      bullets: ["Types: `str`, `int`, `float`, `bool`; check with `type()`", "Print with commas, `+`, f-strings or `.format()`", "`input()` always gives a string", "`int()` and `float()` convert it", "`\"=\" * 30` repeats a string"],
      code: `name = input("Reporter's name: ")

print("=" * 30)
print("          NB NEWS")
print("=" * 30)
print(f"Welcome to the news desk, {name}!")`, caption: "Practice: area-calc.py, temp-converter.py, SI-Calc.py" },
    { type: "section", label: "Day 18", title: "If, while and dictionaries", sub: "Make decisions, repeat until the user is done, and count with a dictionary" },
    { type: "concept", title: "The class voting system",
      bullets: ["`while True` with a `break` as the way out", "A dictionary maps a key to a value", "`in` checks if a key exists; `+= 1` counts a vote", "`max(votes, key=votes.get)` finds the winner"],
      code: `candidates = {"Alice": 0, "Bob": 0, "Chen": 0}
while True:
    voter_name = input("Name, or exit: ")
    if voter_name == "exit":
        break
    elif voter_name in candidates:
        candidates[voter_name] += 1
    else:
        print("Enter the right candidate")

won = max(candidates, key=candidates.get)
print(f"The winner is {won}")`, caption: "From class: Jan 2025 day19/voting-system.py",
      notes: "Build it into NB News: readers_poll.py is the same program with the four news sections as candidates. Ask what happens with lower case sports, and how .title() fixes it." },
    { type: "section", label: "Day 19", title: "For loops, functions and scope", sub: "Loop over lists, write functions, and know where a variable can be used" },
    { type: "concept", title: "Build it: functions for the news desk",
      bullets: ["`for story in stories:` and `for i in range(1, 11):`", "`enumerate()` numbers a list", "`def` with parameters, default values and `return`", "Local and global variables; the `global` keyword"],
      code: `def show_stories(stories):
    for number, story in enumerate(stories, start=1):
        print(f"{number}. [{story['category']}] "
              f"{story['title']}")

def ask_category():
    while True:
        category = input("Category: ").strip().title()
        if category in CATEGORIES:
            return category
        print("Please choose one of the categories.")`, caption: "Compare with python/news_desk.py" },
    { type: "section", label: "Day 20", title: "Modules and a menu program", sub: "Use modules, handle errors, and change the website from Python" },
    { type: "cards", title: "Tools for bigger programs",
      cards: [["Modules", "import math, random, os, json, or your own file. if __name__ == \"__main__\": runs only as a script."], ["try / except", "Catch ValueError or IndexError when the user types something unexpected."], ["Files", "with open(...) reads and writes files. json turns lists and dictionaries into text and back."]],
      notes: "Notes in python-lessons/py resources: modules, exceptions, script compared with module." },
    { type: "build", title: "Build it: the news desk updates the website",
      steps: ["Menu: 1 View, 2 Add, 3 Remove, 4 Save and exit, 5 Exit without saving", "Read the stories from site/js/news-data.js with the json module", "Write them back when you save", "Run `python python/news_desk.py`, add a story, save, refresh the home page: a new card", "Python and JavaScript now share the same data"] },
    { type: "concept", title: "Bonus: Flask, your first Python web page",
      bullets: ["A web framework: Python code that answers browser requests", "Flask is small; Django comes with a database, admin and forms", "`@app.route(\"/\")` connects an address to a function", "Pages in `templates/`, CSS and images in `static/`"],
      code: `from flask import Flask, render_template

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")

# flask --app app run
# open http://127.0.0.1:5000`, caption: "From class: Mar 2025 flask-demo/app.py" },
    { type: "practice", title: "Practice",
      items: ["guess_the_number.py, then add a score to rock-paper.py until the player types quit", "Turn grading.py into a function `get_grade(mark)`", "Save to-do-list.py to a text file so the list is still there next time", "weather-api.py: get a free key, and never commit a real key to GitHub"] },
    { type: "recap", title: "Module 4 recap",
      items: ["Variables, input and f-strings", "if, while, for, lists and dictionaries", "Functions, modules, try / except and files", "The news desk changes the website's data"],
      next: "Next: Module 5, SQL and databases" },
  ],
},

// ───────────────────────────── MODULE 5 (SQL) ─────────────────────────────
{
  num: 5, slug: "module-05-sql-databases", title: "SQL and databases", days: "3 lessons, before Django",
  tagline: "A heads-up on databases: store the NB News stories and messages in tables and ask them questions",
  roadmap: [
    ["Lesson 1", "Tables and SELECT", "Read and filter the stories"],
    ["Lesson 2", "INSERT, UPDATE, DELETE", "Save and fix contact messages"],
    ["Lesson 3", "JOIN, Python and Django", "Stories with their reporters"],
  ],
  slides: [
    { type: "compare", title: "Why a database?",
      left: ["news-data.js (modules 3 and 4)", ["One file the program rewrites", "One person at a time", "Search by reading everything", "Fine for four stories"]],
      right: ["A database", ["Many visitors save at the same time", "Data survives a restart", "Fast searching, sorting and counting", "What Django uses: db.sqlite3"]],
      notes: "This module is a heads-up so Django models, migrations and the admin make sense in module 6. We use SQLite: one file, no server." },
    { type: "section", label: "Lesson 1", title: "Databases, tables and SELECT", sub: "Read a table and ask it questions" },
    { type: "table", title: "A table is like a spreadsheet",
      header: ["id", "category", "title", "views", "reporter_id"],
      rows: [["1", "World", "Leaders meet to talk about clean water", "120", "1"], ["2", "Sports", "Local team wins the city final", "340", "2"], ["3", "Entertainment", "Film festival opens downtown", "95", "3"], ["4", "Lifestyle", "Five easy winter walks in the city", "210", "4"]],
      caption: "The stories table in sql/nbnews.sql. Each row is one story; each column has a name and a type. id is the primary key.",
      notes: "Compare with news-data.js: each object is a row, each key is a column." },
    { type: "concept", title: "Ask questions with SELECT",
      bullets: ["`SELECT columns FROM table`", "`WHERE` filters rows: `=`, `>`, `AND`, `OR`, `LIKE`", "`ORDER BY views DESC` sorts, `LIMIT 3` keeps the first 3", "`COUNT(*)`, `SUM()`, `GROUP BY` summarise", "Text goes in single quotes; end with `;`"],
      code: `SELECT title, views
FROM stories
WHERE category = 'Sports'
ORDER BY views DESC
LIMIT 3;

SELECT category, COUNT(*)
FROM stories
GROUP BY category;`, caption: "Run it in DB Browser for SQLite, Execute SQL tab" },
    { type: "concept", title: "Creating a table",
      bullets: ["Each column has a name and a type", "SQLite types: `INTEGER`, `REAL`, `TEXT`, and `NULL` for no value", "`PRIMARY KEY AUTOINCREMENT` numbers rows for you", "`NOT NULL` makes a column required", "`DEFAULT` fills in a value you leave out"],
      code: `CREATE TABLE stories (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  category    TEXT NOT NULL,
  title       TEXT NOT NULL,
  summary     TEXT,
  views       INTEGER DEFAULT 0,
  reporter_id INTEGER
      REFERENCES reporters(id),
  created_at  TEXT
      DEFAULT CURRENT_TIMESTAMP
);`, caption: "From sql/nbnews.sql" },
    { type: "section", label: "Lesson 2", title: "INSERT, UPDATE and DELETE", sub: "Add, change and remove rows, and do it safely" },
    { type: "cards4", title: "CRUD: the four things every app does",
      cards: [["Create", "INSERT INTO"], ["Read", "SELECT"], ["Update", "UPDATE ... SET"], ["Delete", "DELETE FROM"]],
      notes: "The Django admin in module 6 is a CRUD screen for every table." },
    { type: "concept", title: "Change data safely",
      bullets: ["`INSERT` adds a row; left-out columns get their `DEFAULT`", "`UPDATE ... SET ... WHERE` changes rows", "`DELETE FROM ... WHERE` removes rows", "Always write the `WHERE` first. Without it, every row changes", "Run the same `WHERE` with `SELECT` first to check"],
      code: `INSERT INTO contact_messages
  (first_name, last_name, email,
   subject, message)
VALUES ('Lee', 'Wong', 'lee@example.com',
        'Weather', 'Please add a 14-day
        forecast.');

UPDATE stories SET views = views + 1
WHERE id = 1;

DELETE FROM contact_messages
WHERE subject = 'Correction';`, caption: "The contact_messages table matches the contact form from module 2" },
    { type: "section", label: "Lesson 3", title: "JOIN, and SQL from Python and Django", sub: "Combine tables, and see how Django writes SQL for you" },
    { type: "concept", title: "JOIN two tables",
      bullets: ["The reporter's name is stored once in `reporters`", "Each story keeps only `reporter_id`, a foreign key", "`JOIN ... ON` matches the two", "`LEFT JOIN` also keeps stories with no reporter"],
      code: `SELECT stories.title, reporters.name
FROM stories
JOIN reporters
  ON stories.reporter_id = reporters.id;

-- Leaders meet to talk... | Sam
-- Local team wins...      | Ann
-- Film festival opens...  | Raj`, caption: "Practice: one story is missing. Which, and why?" },
    { type: "concept", title: "SQL from Python",
      bullets: ["`sqlite3` is built into Python", "`connect`, `execute`, `fetchall`, `commit`, `close`", "Use `?` placeholders for anything a user typed", "Joining user text into SQL allows SQL injection"],
      code: `import sqlite3

connection = sqlite3.connect("nbnews.db")
cursor = connection.cursor()

category = input("Section? ").title()
rows = cursor.execute(
    "SELECT title FROM stories"
    " WHERE category = ?", (category,)
).fetchall()

connection.commit()
connection.close()`, caption: "Run it: python sql/try_sql.py" },
    { type: "compare", title: "From SQL to Django",
      left: ["You write SQL (module 5)", ["`CREATE TABLE stories (...)`", "`SELECT * FROM stories`", "`... WHERE category = 'Sports'`", "`INSERT INTO contact_messages ...`"]],
      right: ["Django writes it (module 6)", ["`class Story(models.Model)` + migrate", "`Story.objects.all()`", "`.filter(category=\"Sports\")`", "`form.save()`"]],
      notes: "After module 6 lesson 3, open db.sqlite3 in DB Browser and find news_story. Django and SQL are looking at the same rows." },
    { type: "practice", title: "Practice",
      items: ["List the World stories, most-read first", "Find every story whose title contains `city`", "Insert a message without an email. What error do you get, and why?", "Count the stories each reporter has written (JOIN and GROUP BY)", "Add a menu to try_sql.py, like the news desk"] },
    { type: "recap", title: "Module 5 checkpoint",
      items: ["Without notes, list the three most-read Sports stories", "Save a new contact message with INSERT", "Explain why UPDATE and DELETE always need a WHERE", "Explain why ? placeholders stop SQL injection"],
      next: "Next: Module 6, Django. Models are tables you no longer write by hand" },
  ],
},

// ───────────────────────────── MODULE 6 (Django) ─────────────────────────────
{
  num: 6, slug: "module-06-django", title: "Django (or Flask)", days: "5 lessons",
  tagline: "NB News becomes a web application: pages served by Python, stories from a database, forms that save, and accounts",
  roadmap: [
    ["Lesson 1", "Projects, apps and URLs", "Hello, NB News!"],
    ["Lesson 2", "Templates and static files", "Five pages, one layout"],
    ["Lesson 3", "Models and the admin", "Stories in the database"],
    ["Lesson 4", "Forms and saving data", "Contact messages saved"],
    ["Lesson 5", "Sign-up, login, logout", "Accounts and \"Hi, Ann\""],
  ],
  slides: [
    { type: "section", label: "Lesson 1", title: "Install Django, projects, apps and URLs", sub: "Install Django, create a project and an app, and show a page" },
    { type: "concept", title: "From install to Hello",
      bullets: ["A virtual environment keeps each project's packages apart", "A project (`nbnews`) holds settings; an app (`news`) holds features", "Add the app to `INSTALLED_APPS`", "A view returns a response; `urls.py` connects an address to it"],
      code: `python -m venv venv
python -m pip install django
django-admin startproject nbnews .
python manage.py startapp news
python manage.py runserver

# news/views.py
def home(request):
    return HttpResponse("Hello, NB News!")

# news/urls.py
path("", views.home, name="home")`, caption: "From class: day16 info.txt and day17 commands_used.txt" },
    { type: "section", label: "Lesson 2", title: "Templates and static files", sub: "Move the NB News pages into Django without copying the nav bar five times" },
    { type: "concept", title: "One layout, five pages",
      bullets: ["`layout.html` has the head, nav bars, footer and scripts", "Each page starts with `{% extends \"layout.html\" %}`", "CSS, JS and images live in `news/static/`", "`{% static %}` for files, `{% url %}` for links", "Watch out: `{% %}` inside an HTML comment still runs"],
      code: `{% load static %}
<link rel="stylesheet"
      href="{% static 'css/style.css' %}">
<a href="{% url 'contact' %}">CONTACT</a>

{% block content %}{% endblock %}

<!-- news/home.html -->
{% extends "layout.html" %}
{% block content %}
  <p class="siteName">NB News</p>
{% endblock %}`, caption: "Compare with django-site/news/templates/layout.html" },
    { type: "section", label: "Lesson 3", title: "Models, migrations and the admin", sub: "Store the news stories in a database and manage them in the admin" },
    { type: "concept", title: "A model is a table",
      bullets: ["Each attribute is a column, like `CREATE TABLE` in module 5", "`makemigrations` writes the SQL; `migrate` runs it", "`createsuperuser`, then register the model in `admin.py`", "`Story.objects.all()` replaces news-data.js"],
      code: `class Story(models.Model):
    category = models.CharField(
        max_length=20, choices=CATEGORIES)
    title = models.CharField(max_length=200)
    summary = models.CharField(max_length=500)
    created_at = models.DateTimeField(
        auto_now_add=True)

# views.py
stories = Story.objects.all()[:8]

{% for story in stories %} ... {% endfor %}`, caption: "Compare with django-site/news/models.py" },
    { type: "section", label: "Lesson 4", title: "Forms and saving data", sub: "Take what a visitor types, check it on the server, and save it" },
    { type: "concept", title: "GET shows the form, POST saves it",
      bullets: ["A `ModelForm` is built from the model", "`form.is_valid()` checks on the server", "`{% csrf_token %}` in every POST form", "Redirect after saving so a refresh does not send twice"],
      code: `def contact(request):
    if request.method == "POST":
        form = ContactForm(request.POST)
        if form.is_valid():
            form.save()
            messages.success(request,
                "Thanks for contacting us.")
            return redirect("contact")
    else:
        form = ContactForm()
    return render(request,
        "news/contact.html", {"form": form})`, caption: "Compare with django-site/news/views.py",
      notes: "Exercise: find the bug in the day 19 contact view. Field names in forms.py (contact_fname) do not match what the view reads (user_fname). Second problem: what does it return when the form is not valid?" },
    { type: "section", label: "Lesson 5", title: "Sign-up, login and logout", sub: "Let visitors create an account and log in safely" },
    { type: "compare", title: "Never store a plain password",
      left: ["The bikeWebsiteProj way", ["Saves passwords in its own table", "Stored as plain text", "Anyone who sees the database sees every password"]],
      right: ["Django's User model", ["`User.objects.create_user(...)` stores a hash", "`check_password` compares hashes", "`LoginView`, `LogoutView` and `{% if user.is_authenticated %}`"]],
      notes: "Check on the server as well as in JavaScript: clean_password uses the same rules as signup.js. Keep the input ids signup.js expects so the module 3 live checks still work." },
    { type: "cards", title: "Flask instead of Django",
      cards: [["Lessons 1 and 2", "Map straight across: routes, templates and static files."], ["Lessons 3 to 5", "Need extra packages in Flask that Django has built in: database, forms and accounts."], ["Start here", "The Flask bonus lesson in module 4 and the Mar 2025 Flask demo."]] },
    { type: "practice", title: "Practice",
      items: ["Run the server on a different port: `runserver 5000`", "Add a story in the admin and refresh the home page", "Find both bugs in the day 19 contact view", "Run `python manage.py test` to check everything still works"] },
    { type: "recap", title: "Final project checkpoint",
      items: ["A visitor can read the news and check the weather", "A visitor can send a message and create an account", "You can add stories and read messages in the admin", "All without touching any HTML"],
      next: "Well done. NB News is a real web application" },
  ],
},
];
