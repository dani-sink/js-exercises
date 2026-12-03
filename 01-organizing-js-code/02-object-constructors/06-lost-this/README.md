# 06 · Lost `this`

**Type:** Fix

Two functions crash with `TypeError: Cannot read properties of undefined`. In both, a method is handed to other code as a callback. Fix them.

Rules:

- Don't change `Counter`, `Greeter`, their prototype methods, or `clickTimes`. Only fix `setupCounter` and `greetAll`.
- Use a different fix for each, so you practise both common ones.

```bash
npm run test:watch -- lostThis
```

<details><summary>Hint</summary>

`clickTimes(counter.increment, 3)` passes the function _alone_: the "`counter.`" part is gone by the time it's called. Two fixes: `.bind(counter)`, or wrap the call in an arrow function so it's still called as `counter.increment()`.
</details>
