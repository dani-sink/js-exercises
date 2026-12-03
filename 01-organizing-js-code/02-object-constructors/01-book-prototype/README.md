# 01 · Book Prototype

**Type:** Implement

Write a `Book` constructor for the Library project.

- A book stores `title`, `author`, `pages` and `read` (a boolean) **on the instance**.
- `info()` returns a summary:
  - `"The Hobbit by J.R.R. Tolkien, 295 pages, not read yet"`
  - `"Dune by Frank Herbert, 412 pages, already read"`
- `info` must live on **`Book.prototype`**, not be copied onto every book.

```bash
npm run test:watch -- bookPrototype
```

<details><summary>Hint</summary>

Fields go on `this` inside the constructor. Shared methods go on `Book.prototype.info = function () { … }`. Use a regular `function`, not an arrow: you need `this`.
</details>
