# 05 · Predict `this`

**Type:** Predict

**Don't edit `snippet.js`.** Read it, and for each numbered `console.log`, predict what it prints. Write your answers, in order, in `prediction.js`:

```javascript
export const myPrediction = ["Robo", undefined /* … */];
```

- Use the actual value: `undefined`, not the string `"undefined"`.
- Write all 7 predictions **before** running the tests. No running the snippet first!

```bash
npm run test:watch -- thisPredict
```

The test runs the snippet itself and compares each line with your prediction. For each wrong one, Jest shows the real value as "Expected". Before checking the solution, make sure you can explain _why_ each answer is what it is.

Note: `this?.name` reads `name` if `this` is an object and gives `undefined` (instead of crashing) if `this` is `undefined`.
