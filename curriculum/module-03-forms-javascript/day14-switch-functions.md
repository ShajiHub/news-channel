# Day 14: Switch, logic and functions

## Goal
Choose between many options with switch, combine conditions, and package code in functions.

## Topics
- `switch` and `case`, including `switch (true)` for ranges
- Logical AND `&&`, OR `||`, NOT `!` (try the [logic gate simulator](https://academo.org/demos/logic-gate-simulator/))
- Functions: predefined (`alert`, `Math.round`) and user defined
- Parameters and `return`; arrow functions `() => {}`
- Changing CSS from JavaScript: `element.classList.add / remove / toggle`
- Saving a value in the browser with `localStorage`

## Class examples
- Jan 2025: [`switch-sample.js`](../../class-materials/module-03-javascript/class-examples/2025-01-jan/day14-javascript/switch-sample.js), [`switch-extended.js`](../../class-materials/module-03-javascript/class-examples/2025-01-jan/day14-javascript/switch-extended.js), [`or-nor.js`](../../class-materials/module-03-javascript/class-examples/2025-01-jan/day14-javascript/or-nor.js), [`predefined-function.js`](../../class-materials/module-03-javascript/class-examples/2025-01-jan/day14-javascript/predefined-function.js), [`game.html`](../../class-materials/module-03-javascript/class-examples/2025-01-jan/day14-javascript/game.html)
- Nov 2024: [`6-switch.js`](../../class-materials/module-03-javascript/class-examples/2024-11-nov/day14-Javascript/6-switch.js), [`8-functions.js`](../../class-materials/module-03-javascript/class-examples/2024-11-nov/day14-Javascript/8-functions.js), [`switch-with-arrow-function.js`](../../class-materials/module-03-javascript/class-examples/2024-11-nov/day14-Javascript/switch-with-arrow-function.js), [`marksheet.html`](../../class-materials/module-03-javascript/class-examples/2024-11-nov/day14-Javascript/marksheet.html)
- Mar 2025: [`arrow-function.js`](../../class-materials/module-03-javascript/class-examples/2025-03-mar/day14-javascript/arrow-function.js), [`switch-extended_2.js`](../../class-materials/module-03-javascript/class-examples/2025-03-mar/day14-javascript/switch-extended_2.js)
- May 2024: [`toggle-theme-with-local-storage.html`](../../class-materials/week1/day14-js/js-games/toggle-theme-with-local-storage.html), [`using-css-variable.html`](../../class-materials/week1/day14-js/js-games/using-css-variable.html), and the [`dynamic-html-css`](../../class-materials/week1/day14-js/dynamic-html-css/) demos

## Practice
1. [`calculator.js`](../../practice%20programs%20-%20HTML-CSS/javascript-practice/calculator.js): rewrite it with a switch on the operator.
2. [`prime-number.js`](../../practice%20programs%20-%20HTML-CSS/javascript-practice/prime-number.js) as a function `isPrime(n)` that returns true or false.

## Build it into NB News
Add a theme button to the top bar of every page, and in [`site/js/script.js`](../../site/js/script.js):
1. a function `applyTheme(theme)` that toggles the `dark-theme` class on `<body>` and swaps the moon and sun icon
2. on page load, `applyTheme(localStorage.getItem("nbTheme") || "light")`
3. on click, save the new theme with `localStorage.setItem` and apply it

Then add `body.dark-theme` rules to `css/style.css`. Switch to dark, go to another page: is it still dark?
