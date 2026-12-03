import { setupCounter, greetAll, Counter } from "./lostThis.js";

describe("setupCounter", () => {
  test("the counter is clicked 3 times", () => {
    expect(setupCounter().count).toBe(3);
  });

  test("it returns a real Counter", () => {
    expect(setupCounter()).toBeInstanceOf(Counter);
  });
});

describe("greetAll", () => {
  test("greets everyone", () => {
    expect(greetAll(["Ann", "Bo"])).toEqual(["Hello, Ann!", "Hello, Bo!"]);
  });

  test("works with an empty list", () => {
    expect(greetAll([])).toEqual([]);
  });
});
