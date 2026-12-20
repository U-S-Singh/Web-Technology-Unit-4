# Unit 4 — JavaScript Fundamentals and DOM

JavaScript adds behaviour to web pages. Use `const` by default and `let` when reassignment is needed.

## Types
Primitive values include string, number, bigint, boolean, undefined, symbol, and null. Objects include arrays and ordinary objects.

## Control flow
Use `if/else` and `switch` for decisions; `for`, `while`, and array methods for repetition.

## Functions
```js
function add(a, b) { return a + b; }
const multiply = (a, b) => a * b;
```

## Arrays and objects
```js
const topics = ["HTML", "CSS", "JavaScript"];
const learner = { name: "Asha", year: 1 };
```

## DOM
The Document Object Model represents a page as a tree. Useful methods include `querySelector`, `querySelectorAll`, `createElement`, `textContent`, and `classList.add`.

## Events
Use `addEventListener` to respond to clicks and form submissions. Prefer `textContent` for plain user-provided text instead of injecting it as HTML.
