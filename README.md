# Assignment-17.11.25
# JS Basics – ES6 Practice

This repository contains multiple JavaScript exercises focused on modern ES6+ features like template literals, arrow functions, spread/rest operators, destructuring, optional chaining, and scoping.

## Files Overview

### 1. Multi-Level Array & Object Destructuring

**File:** `L1-multi-level-destructuring.js`  
**Topics:** Array `.map()`, nested object destructuring, property renaming.

- Extracts `name`, `city`, and `street.name` from an array of people objects.
- Returns strings like:  
  `"Alice lives in New York on Broadway"`.

---

### 2. Merging & Updating Nested Objects (Spread Operator)

**File:** `L1-merge-nested-objects.js`  
**Topics:** Object spread, shallow copy, nested merge.

- Merges `profile` and `updates` objects.
- Ensures nested `address` properties are merged correctly (city preserved, zipcode & country updated).

---

### 3. Template Literals & Shorthands

**File:** `template-literals-shorthands.js`  
**Topics:** Template strings, object property shorthand, method shorthand, arrow function shorthand.

- Greets a user with a course name using template literals.
- Converts an object to shorthand syntax.
- Implements `getFullName` as a concise arrow function.

---

### 4. Arrow Functions & Ternary Operator

**File:** `arrow-functions-ternary.js`  
**Topics:** Arrow functions, ternary operator, default/conditional values.

- `isEven(n)` using arrow function.
- Rewrites `if/else` to ternary for `"Pass"` / `"Fail"`.
- `greet(name)` prints `"Hello, <name>"` or `"Hello, Guest"` using ternary.

---

### 5. Spread, Rest & Destructuring

**File:** `spread-rest-destructuring.js`  
**Topics:** Array spread, rest parameters, multi-level object destructuring.

- Merges two arrays with spread.
- Implements `sum(...nums)` with rest + `reduce`.
- Destructures `user` to get `name`, `city`, and `pin`.

---

### 6. Scoping & Optional Chaining

**File:** `scoping-optional-chaining.js`  
**Topics:** `let` vs `var` vs `const`, block scope, optional chaining.

- Demonstrates scope difference between `let` and `var`.
- Accesses nested properties safely using `?.`.
- Shows how optional chaining prevents runtime errors when properties are missing.

---

### 7. Combined Practice File

**File:** `all-in-one.js`  
**Topics:**  
Template literals, arrow functions, `this`, rest/spread, destructuring, optional chaining, scoping, ternary operator, arrays, object shorthand, method shorthand.

This single file solves:

1. Template literals + expressions  
2. Arrow functions & `this`  
3. Rest, spread & copying objects  
4. Destructuring & optional chaining  
5. Scoping (`let` / `var` / `const`)  
6. Ternary operator practice  
7. Spread, rest & arrays  
8. Object destructuring & shorthand  
9. Template literals (more practice)  
10. Arrow function shorthands  
11. Spread operator (arrays & objects)  
12. Optional chaining (more practice)

All tasks are grouped with numbered sections and scoped using blocks (`{ ... }`) so variables don’t conflict.

---

## How to Run

Make sure you have [Node.js](https://nodejs.org/) installed.

Run any file with:

```bash
node filename.js

