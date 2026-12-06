# Day 13: If, template literals and user input

## Goal
Make decisions in code and build text from variables.

## Topics
- `if`, `else if`, `else`, and nested if
- Comparison operators; `==` compared with `===` (strictly equal)
- Template literals: `` `Hello ${name}` `` (interpolation)
- User input with `prompt()` and `alert()`, and from an input field
- Reading input as you type (real-time input)

## Class examples
- Jan 2025: [`if-statement.js`](../../class-materials/module-03-javascript/class-examples/2025-01-jan/day13-javascript/if-statement.js), [`strictly-equal.js`](../../class-materials/module-03-javascript/class-examples/2025-01-jan/day13-javascript/strictly-equal.js), [`template-literals.js`](../../class-materials/module-03-javascript/class-examples/2025-01-jan/day13-javascript/template-literals.js), [`prompt-sample.html`](../../class-materials/module-03-javascript/class-examples/2025-01-jan/day13-javascript/prompt-sample.html), [`userinput-inputfield.html`](../../class-materials/module-03-javascript/class-examples/2025-01-jan/day13-javascript/userinput-inputfield.html)
- Nov 2024: [`4-template-literals.js`](../../class-materials/module-03-javascript/class-examples/2024-11-nov/day13-Javascript/4-template-literals.js), [`5-if-loop.js`](../../class-materials/module-03-javascript/class-examples/2024-11-nov/day13-Javascript/5-if-loop.js), [`realtime-input.html`](../../class-materials/module-03-javascript/class-examples/2024-11-nov/day13-Javascript/realtime-input.html), [`check-box.html`](../../class-materials/module-03-javascript/class-examples/2024-11-nov/day13-Javascript/check-box.html)
- Mar 2025: [`if-statements.js`](../../class-materials/module-03-javascript/class-examples/2025-03-mar/day13-javascript/if-statements.js), [`user-prompt.html`](../../class-materials/module-03-javascript/class-examples/2025-03-mar/day13-javascript/user-prompt.html)

## Practice
1. [`Find-the-largest-number.js`](../../practice%20programs%20-%20HTML-CSS/javascript-practice/Find-the-largest-number.js) and [`guessing-game.js`](../../practice%20programs%20-%20HTML-CSS/javascript-practice/guessing-game.js)
2. Ask for a mark with `prompt()` and show the grade (A, B, C, fail) with if / else if.

## Build it into NB News
Add `<p id="greeting" class="greeting"></p>` under the site name, and write [`site/js/home.js`](../../site/js/home.js):
- a function `getGreeting(hour)` that returns "Good morning" before 12, "Good afternoon" before 18, otherwise "Good evening"
- a template literal that writes `Good morning! Today is Sunday, December 6, 2026.` into the paragraph
