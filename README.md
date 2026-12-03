# JS Exercises

Small practice exercises for [The Odin Project](https://www.theodinproject.com/)'s JavaScript course, one set per lesson. Each exercise takes 15–30 minutes and is checked by Jest tests.

## Setup

```bash
npm install
```

## Branches

| Branch      | Contains                       |
| ----------- | ------------------------------ |
| `main`      | starter files: **work here**   |
| `solutions` | finished solutions, same tests |

Both branches have identical tests and READMEs. Only the starter files differ.

## How to do an exercise

1. **Read** the exercise's `README.md`.
2. **Start the tests in watch mode** for just that exercise:
   ```bash
   npm run test:watch -- bookPrototype
   ```
   (Any part of the file name works.)
3. **Make the first test pass.** In **Implement** exercises the other tests are marked `test.skip`. Remove one `.skip` at a time and go red → green.
4. **Commit** when everything is green:
   ```bash
   git add . && git commit -m "solve: book-prototype"
   ```
5. **Compare** with the solution:
   ```bash
   git diff main solutions -- 01-organizing-js-code/02-object-constructors/01-book-prototype/
   git show solutions:01-organizing-js-code/02-object-constructors/01-book-prototype/bookPrototype.js
   ```

Only look at a solution **after** you've solved it or made a real attempt. `git log --oneline` doubles as your progress record.

## Exercise types

| Type          | Starter                                     | Done when                                                |
| ------------- | ------------------------------------------- | -------------------------------------------------------- |
| **Implement** | empty stub                                  | all tests pass, `.skip`s removed                         |
| **Fix**       | buggy code, tests start red                 | all tests pass                                           |
| **Refactor**  | working code in an old style                | behaviour tests stay green and the new-style test passes |
| **Predict**   | code you **don't edit** + a `prediction.js` | your predictions match what the code really logs         |

**Predict exercises:** write your prediction in `prediction.js` _before_ running anything. The test runs the snippet itself and compares. When a guess is wrong, Jest's "Expected" line shows the real value.

## Progress

### 01 · Organizing Your JS Code

**02 · Object Constructors**

- [ ] 01 · book-prototype (Implement)
- [ ] 02 · new-guard (Implement)
- [ ] 03 · animal-inheritance (Implement)
- [ ] 04 · shared-stomach (Fix)
- [ ] 05 · this-predict (Predict)
- [ ] 06 · lost-this (Fix)

_More lessons coming: Organizing Code with Objects, Factory Functions & Module Pattern, Classes, ES6 Modules, JSON, OOP Principles._
