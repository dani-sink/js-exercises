# 02 · New Guard

**Type:** Implement

`Player` already works when called with `new`. Calling it **without** `new` should fail loudly with a clear message, not with a confusing error from deep inside.

- `new Player("Ada", "X")` works as before.
- `Player("Ada", "X")` throws an `Error` whose message mentions `new`.

```bash
npm run test:watch -- newGuard
```

Try it first: comment out your guard and read the error you get instead. Files using `import`/`export` run in strict mode, so `this` is `undefined` without `new`. In an old-style script, `this` would be the global object, and `Player("Ada", "X")` would silently create a global `name` variable.

<details><summary>Hint</summary>

Inside a function, `new.target` is the constructor when called with `new` and `undefined` otherwise.
</details>
