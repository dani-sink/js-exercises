// One prediction per numbered console.log in snippet.js, in order.
export const myPrediction = [
  "Robo", //      #1 method call: `this` is the object before the dot
  undefined, //   #2 detached call: `this` is undefined in strict mode
  "Other", //     #3 .call sets `this` explicitly
  "Robo", //      #4 bind locks `this` to robot
  "Robo", //      #5 a bound function ignores .call's `this`
  undefined, //   #6 arrows take `this` from where they're written: run(), called plainly
  "Twin", //      #7 same function, but now twin is before the dot
];
