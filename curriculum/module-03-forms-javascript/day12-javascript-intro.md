# Day 12: What JavaScript is: variables and data types

## Goal
Run JavaScript, store values in variables, and print them.

## Topics
- HTML is the structure, CSS is the styling, JavaScript is the behaviour
- What JavaScript is used for: form validation, APIs, games, Node.js on the server, React for user interfaces
- Ways to run it: the browser console, a `<script>` tag, the Code Runner extension
- `console.log()`
- Variables with `let`, the older `var`, and constants with `const`
- Data types: string, number, boolean; `typeof`
- Adding numbers and joining strings (concatenation)
- JavaScript is case sensitive

## Class examples
- Jan 2025: [`day12-javascript/1-javascript-intro.js`](../../class-materials/module-03-javascript/class-examples/2025-01-jan/day12-javascript/1-javascript-intro.js) and [`javascript-test.html`](../../class-materials/module-03-javascript/class-examples/2025-01-jan/day12-javascript/javascript-test.html), agenda in [`overview.txt`](../../class-materials/module-03-javascript/class-examples/2025-01-jan/day12-javascript/overview.txt)
- Nov 2024: [`1-javascript-intro.js`](../../class-materials/module-03-javascript/class-examples/2024-11-nov/day12-Javascript/1-javascript-intro.js), [`2-constant.js`](../../class-materials/module-03-javascript/class-examples/2024-11-nov/day12-Javascript/2-constant.js), [`3-concatenation-addition.js`](../../class-materials/module-03-javascript/class-examples/2024-11-nov/day12-Javascript/3-concatenation-addition.js)
- Mar 2025: [`day12/test-javascript.html`](../../class-materials/module-03-javascript/class-examples/2025-03-mar/day12/test-javascript.html)
- May 2024: [`day12-js/1-javascript-intro.js`](../../class-materials/week1/day12-js/1-javascript-intro.js)

## Practice
1. [`Odd-or-Even-Checker.js`](../../practice%20programs%20-%20HTML-CSS/javascript-practice/Odd-or-Even-Checker.js) and [`multiplication-table.js`](../../practice%20programs%20-%20HTML-CSS/javascript-practice/multiplication-table.js)
2. In the console, try `"5" + 5` and `5 + 5`. Use `typeof` to explain the difference.

## Build it into NB News
Open [`site/js/script.js`](../../site/js/script.js). The first part puts the current year in the footer:
```js
const cYear = document.getElementById("currentYear");
const curYear = new Date();
if (cYear) {
    cYear.textContent = curYear.getFullYear();
}
```
Link it at the end of every page's `<body>` with `<script src="js/script.js"></script>`. Why does the script go at the end and not in the `<head>`?
