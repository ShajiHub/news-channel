# Day 15: Loops, arrays and events

## Goal
Repeat code with loops, keep lists in arrays, and react to what the user does.

## Topics
- `for` loops and `for...of`
- Arrays: `push`, `length`, index from 0; arrays of objects (like a small JSON file)
- Creating elements: `document.createElement`, `innerHTML`, `appendChild`
- Events with `addEventListener`: click, mouseover, keydown, input, change, focus and blur, submit
- `event.preventDefault()`; `display` and `z-index` for a modal

## Class examples
- Jan 2025: [`for-loop.js`](../../class-materials/module-03-javascript/class-examples/2025-01-jan/day15-javascript/for-loop.js), [`functions.js`](../../class-materials/module-03-javascript/class-examples/2025-01-jan/day15-javascript/functions.js), [`events.html`](../../class-materials/module-03-javascript/class-examples/2025-01-jan/day15-javascript/events.html)
- Mar 2025: [`arrays.js`](../../class-materials/module-03-javascript/class-examples/2025-03-mar/day14-javascript/arrays.js), [`fruits-json.js`](../../class-materials/module-03-javascript/class-examples/2025-03-mar/day14-javascript/fruits-json.js), [`events.html`](../../class-materials/module-03-javascript/class-examples/2025-03-mar/day14-javascript/events.html)
- Nov 2024: [`for-loop.js`](../../class-materials/module-03-javascript/class-examples/2024-11-nov/day15/for-loop.js), [`practice-events.html`](../../class-materials/module-03-javascript/class-examples/2024-11-nov/day15/practice-events.html), [`random-color.html`](../../class-materials/module-03-javascript/class-examples/2024-11-nov/day15/random-color.html)
- The 20 event demos in [`events-javascript/`](../../class-materials/module-03-javascript/events-javascript/), from [`1-click-event.html`](../../class-materials/module-03-javascript/events-javascript/1-click-event.html) to [`20-animation-start-end-event.html`](../../class-materials/module-03-javascript/events-javascript/20-animation-start-end-event.html), plus [`moving-object`](../../class-materials/module-03-javascript/events-javascript/moving-object/game-moving-object.html)
- May 2024: [`array-samp.js`](../../class-materials/week1/day14/array-samp.js) and the [`js-games`](../../class-materials/week1/day14-js/js-games/)

## Practice
1. [`count-vowels.js`](../../practice%20programs%20-%20HTML-CSS/javascript-practice/count-vowels.js) and [`Reverse-a-String.js`](../../practice%20programs%20-%20HTML-CSS/javascript-practice/Reverse-a-String.js) with a for loop
2. Pick three event demos, change what they do, and explain which event fires when.
3. [`5-create-a-modal-popup.html`](../../practice%20programs%20-%20HTML-CSS/advanced-html-css/5-create-a-modal-popup.html)

## Build it into NB News
1. **News cards from data.** Move the stories into an array of objects in [`site/js/news-data.js`](../../site/js/news-data.js). In `home.js`, loop over `stories` and build one Bootstrap card per story with a template literal. Add a fifth story to the array: does a fifth card appear?
2. **Login modal.** Add a LOGIN link to the top bar. In `script.js`, build the modal with `createElement`, show it by adding a `show` class (`display: flex`, `z-index: 1000`), and close it with the × button, a click outside the box, or the Escape key.
