# Day 16: Form validation with RegEx

## Goal
Check a form in the browser before it is sent, and give helpful messages while the user types.

## Topics
- Regular expressions (RegEx): `/[A-Z]/`, `.test()`, and an email pattern piece by piece
- Password rules: length, uppercase, lowercase, number, special character
- Showing errors next to the form; red and green borders
- Checking when the user leaves a box (`blur`) or types (`input`)
- Show / hide password by switching `type="password"` and `type="text"`
- Putting the website on GitHub

## Class examples
- Jan 2025: [`day16/signup.html`](../../class-materials/module-03-javascript/class-examples/2025-01-jan/day16/signup.html), [`pwd-with-icon.html`](../../class-materials/module-03-javascript/class-examples/2025-01-jan/day16/pwd-with-icon.html), [`email-regex-breakdown.txt`](../../class-materials/module-03-javascript/class-examples/2025-01-jan/day16/email-regex-breakdown.txt), [`check-type.html`](../../class-materials/module-03-javascript/class-examples/2025-01-jan/day16/check-type.html)
- Mar 2025: [`day15-js/signup.html`](../../class-materials/module-03-javascript/class-examples/2025-03-mar/day15-js/signup.html) and [`pwd_with_icon.html`](../../class-materials/module-03-javascript/class-examples/2025-03-mar/day15-js/pwd_with_icon.html)
- Nov 2024: [`live-input-with-validation-styling.html`](../../class-materials/module-03-javascript/class-examples/2024-11-nov/day13-Javascript/live-input-with-validation-styling.html), [`dynamic-form.html`](../../class-materials/module-03-javascript/class-examples/2024-11-nov/day16/dynamic-form.html)
- May 2024: [`day14/signup.html`](../../class-materials/week1/day14/signup.html)

## Practice
1. [`3-login-form-with-validation.html`](../../practice%20programs%20-%20HTML-CSS/advanced-html-css/3-login-form-with-validation.html)
2. Read `email-regex-breakdown.txt`, then write a pattern for a Canadian postal code like `M4G 3E5`.

## Build it into NB News
Move the sign-up checks out of `signup.html` into [`site/js/signup.js`](../../site/js/signup.js):
1. one function per rule (`checkName`, `checkEmail`, `checkPassword`) that returns an error message or `""`
2. on `blur`, give the box a red or green border; on `submit`, list every error and stop the form with `event.preventDefault()`
3. an eye button inside the password box that switches between showing and hiding the password

## After class: put NB News online
Follow the [solo project guide](../../class-materials/github-lesson-plan/solo-project-guide.md) to push your site to GitHub, then turn on GitHub Pages (Settings, Pages, deploy from branch). Forward-slash paths from module 1 are what make the images load online.
