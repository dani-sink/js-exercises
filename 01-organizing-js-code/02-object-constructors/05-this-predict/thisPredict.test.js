import { run } from "./snippet.js";
import { myPrediction } from "./prediction.js";

// Run the snippet once and record what it actually logs.
const actual = (() => {
  const spy = jest.spyOn(console, "log").mockImplementation(() => {});
  run();
  const logged = spy.mock.calls.map((args) => args[0]);
  spy.mockRestore();
  return logged;
})();

describe("predict `this`", () => {
  test("you made one prediction per console.log", () => {
    expect(myPrediction).toHaveLength(actual.length);
  });

  test.each(actual.map((_, i) => i + 1))("#%i matches", (n) => {
    expect(myPrediction.length).toBeGreaterThanOrEqual(n);
    expect(myPrediction[n - 1]).toEqual(actual[n - 1]);
  });
});
