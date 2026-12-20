# Unit 4 — JavaScript Fundamentals and DOM

## JavaScript basics
JavaScript adds behaviour to web pages. Use `const` by default and `let` when reassignment is required. Avoid `var` in new code unless studying legacy examples.

## Types and values
Primitive types include string, number, bigint, boolean, undefined, symbol, and null. Objects include arrays and ordinary objects.

## Control flow
Use `if/else` and `switch` for decisions; `for`, `while`, and array methods for repetition and collection processing.

## Functions
```js
function add(a, b) {
  return a + b;
}
const multiply = (a, b) => a * b;
```

## Arrays and objects
```js
const topics = ["HTML", "CSS", "JavaScript"];
const student = { name: "Asha", year: 1 };
```

## DOM
The Document Object Model represents the page as a tree. Common methods:
- `document.querySelector()`
- `document.querySelectorAll()`
- `document.createElement()`
- `element.textContent`
- `element.classList.add()`

## Events
Use `addEventListener()` to respond to actions such as clicks and form submissions. Prefer `textContent` for plain user-provided text rather than inserting it as HTML.
