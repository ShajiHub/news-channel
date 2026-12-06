# Module 3: Forms and JavaScript

**Learner handout · Days 12 to 16 · NB News course**  
Shaji Creative Labs, Coding for Future program

JavaScript adds behaviour to the page. By the end of this module NB News greets the visitor, builds its news cards from data, remembers a dark theme, opens a login modal and checks the sign-up form while you type.

**How to use this handout:** run every example yourself, in the browser console (F12, Console) or a `.js` file with the Code Runner extension. Answers are at the end. Lessons and class files: [`curriculum/module-03-forms-javascript`](../../curriculum/module-03-forms-javascript/).

---

## Day 12: Variables and data types

HTML is the structure, CSS is the styling, **JavaScript is the behaviour**.

From class, Jan 2025 `1-javascript-intro.js`:

```js
let first_name = "John";       // let: the value can change
console.log("Hello", first_name);
let a = 100;
let b = 200;
let c = a + b;                 // 300
let isValid = true;
const PI = 3.14;               // const: cannot be changed
// PI = 767.9   is not allowed
```

- Data types: **string** (`"text"`), **number** (`42`, `3.14`), **boolean** (`true`, `false`). Check with `typeof`.
- `+` adds numbers but **joins** strings: `"5" + 5` is `"55"`, `5 + 5` is `10`.
- JavaScript is case sensitive: `firstName` and `firstname` are different variables.
- `var` is the older way to declare a variable. Use `let` and `const`.

**NB News:** the footer year. Put `<script src="js/script.js"></script>` at the **end** of the `<body>`, so the page's elements exist before the script looks for them.

```js
const cYear = document.getElementById("currentYear");
if (cYear) { cYear.textContent = new Date().getFullYear(); }
```

## Day 13: If, template literals and user input

```js
function getGreeting(hour) {
  if (hour < 12) {
    return "Good morning";
  } else if (hour < 18) {
    return "Good afternoon";
  } else {
    return "Good evening";
  }
}
```

- `===` checks value **and** type (`5 === "5"` is false). `==` converts first (`5 == "5"` is true). Prefer `===`.
- **Template literals** use backticks and `${}`: `` `Good morning! Today is ${today}.` ``
- `prompt("Your name?")` asks, `alert("Hi")` shows a message. Input from a field: `document.getElementById("name").value`.

## Day 14: Switch, logic and functions

```js
switch (dayNumber) {
  case 1:
    console.log("Today is Monday");
    break;          // without break, it falls through to the next case
  case 2:
    console.log("Today is Tuesday");
    break;
  default:
    console.log("Another day");
}
```

- `switch (true)` with `case mark >= 80:` handles ranges.
- Logic: `&&` (and), `||` (or), `!` (not).
- A **function** packages code. **Parameters** go in, `return` sends a result out. Arrow function: `const double = (n) => n * 2;`
- Change CSS from JavaScript with `element.classList.add / remove / toggle("name")`.
- `localStorage.setItem("nbTheme", "dark")` saves a value in the browser; `localStorage.getItem("nbTheme")` reads it back, even after the page closes.

## Day 15: Loops, arrays and events

```js
const stories = [
  { "category": "World",  "title": "Leaders meet to talk about clean water" },
  { "category": "Sports", "title": "Local team wins the city final" }
];
stories.push({ "category": "Lifestyle", "title": "Five easy winter walks" });
console.log(stories.length);       // 3
console.log(stories[0].title);     // the first story: arrays count from 0

for (const story of stories) {
  const col = document.createElement("div");
  col.innerHTML = `<h5>${story.title}</h5>`;
  cardRow.appendChild(col);
}
```

**Events** run code when the user does something:

```js
button.addEventListener("click", () => { modal.classList.add("show"); });
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") { modal.classList.remove("show"); }
});
```

Useful events: `click`, `mouseover`, `keydown`, `input` (every keystroke), `change`, `focus`, `blur` (leaving a box), `submit`. `event.preventDefault()` stops the browser's normal action, like sending a form.

A modal is a box shown on top of the page: `display: flex` and a high `z-index` when it has the `show` class.

## Day 16: Form validation with RegEx

A **regular expression** is a pattern. `.test()` returns true or false.

```js
function checkEmail(value) {
  const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
  return emailPattern.test(value) ? "" : "Enter a valid email.";
}
```

Reading the pattern (from `email-regex-breakdown.txt`): `^` start; `[a-zA-Z0-9._-]+` one or more letters, digits, dots, underscores or hyphens; `@`; the domain; `\.` a real dot; `[a-zA-Z]{2,6}` 2 to 6 letters; `$` end.

- Password rules: `value.length >= 8`, `/[A-Z]/`, `/[a-z]/`, `/[0-9]/`, `/[^A-Za-z0-9]/` (special character).
- On `blur`, add a red or green border; on `submit`, list every error and call `event.preventDefault()`.
- Show or hide a password: `input.type = input.type === "password" ? "text" : "password";`

## Bonus: live weather with fetch

```js
async function loadWeather() {
  try {
    const response = await fetch(url);
    const data = await response.json();
    console.log(data.daily.temperature_2m_max[0]);
  } catch (error) {
    console.log("Could not load the weather", error);
  }
}
```

An **API** sends data as **JSON**. `await` waits for the answer; `try / catch` keeps the page working if the internet or the API fails. Open-Meteo is free and needs no key.

---

## Common mistakes

- `=` (assign) where you meant `===` (compare).
- Forgetting `break` in a switch.
- Loading the script in the `<head>`: `getElementById` returns `null` because the element does not exist yet.
- Treating input as a number: `prompt()` and `.value` always give a string. Use `Number(value)`.

## Exercises

1. What do `typeof "5"`, `typeof 5` and `typeof true` print? What is `"5" + 5`?
2. Ask for a mark with `prompt()` and print A (80+), B (65+), C (50+) or Fail.
3. Rewrite exercise 2 with `switch (true)`.
4. Write a function `isEven(n)` that returns true or false.
5. Write an arrow function `square` that returns a number times itself.
6. Given `const sections = ["World", "Sports", "Entertainment", "Lifestyle"]`, print each with a `for...of` loop, then print how many there are.
7. Write code that changes a button's text to "Clicked!" when it is clicked.
8. Write a RegEx that tests a Canadian postal code like `M4G 3E5`.
9. Why should `signup.js` check the form, and why must the server check it again later?

## Answers

1. `"string"`, `"number"`, `"boolean"`; `"5" + 5` is `"55"`.
2.
   ```js
   const mark = Number(prompt("Your mark?"));
   if (mark >= 80) { console.log("A"); }
   else if (mark >= 65) { console.log("B"); }
   else if (mark >= 50) { console.log("C"); }
   else { console.log("Fail"); }
   ```
3.
   ```js
   switch (true) {
     case mark >= 80: console.log("A"); break;
     case mark >= 65: console.log("B"); break;
     case mark >= 50: console.log("C"); break;
     default: console.log("Fail");
   }
   ```
4. `function isEven(n) { return n % 2 === 0; }`
5. `const square = (n) => n * n;`
6.
   ```js
   for (const section of sections) { console.log(section); }
   console.log(sections.length);   // 4
   ```
7.
   ```js
   const btn = document.getElementById("myButton");
   btn.addEventListener("click", () => { btn.textContent = "Clicked!"; });
   ```
8. `/^[A-Za-z]\d[A-Za-z] ?\d[A-Za-z]\d$/` (letter, digit, letter, optional space, digit, letter, digit).
9. Checking in the browser gives instant, friendly messages. But anyone can switch JavaScript off or send data without the page, so the server (Django, module 6) must check again before it saves anything.

## Check yourself

- [ ] I can declare variables with `let` and `const` and explain the data types.
- [ ] I can write if / else, switch and functions that return a value.
- [ ] I can loop over an array of objects and build HTML from it.
- [ ] I can react to click, input, blur and submit events.
- [ ] My sign-up form shows live errors, and NB News is online with GitHub Pages.
