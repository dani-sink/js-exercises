# 04 · Shared Stomach

**Type:** Fix

Two hamsters, `speedy` and `lazy`. Only `speedy` eats, yet `lazy` ends up full too. Find out why and fix it.

Rules:

- `eat` must stay on `Hamster.prototype` (shared by all hamsters).
- Each hamster gets its own stomach.

```bash
npm run test:watch -- sharedStomach
```

<details><summary>Hint</summary>

`this.stomach.push(...)` first _reads_ `this.stomach`. Where does that lookup find the array? Then ask: where should per-instance state live?
</details>
