import { Hamster } from "./sharedStomach.js";

describe("Hamster", () => {
  test("a hamster that eats has the food in its stomach", () => {
    const speedy = new Hamster("Speedy");
    speedy.eat("apple");
    expect(speedy.stomach).toEqual(["apple"]);
  });

  test("a hamster that didn't eat has an empty stomach", () => {
    const speedy = new Hamster("Speedy");
    const lazy = new Hamster("Lazy");
    speedy.eat("carrot");
    expect(lazy.stomach).toEqual([]);
  });

  test("every hamster owns its own stomach", () => {
    const a = new Hamster("A");
    const b = new Hamster("B");
    expect(Object.hasOwn(a, "stomach")).toBe(true);
    expect(a.stomach).not.toBe(b.stomach);
  });

  test("eat stays shared on the prototype", () => {
    const a = new Hamster("A");
    expect(Object.hasOwn(a, "eat")).toBe(false);
    expect(typeof Hamster.prototype.eat).toBe("function");
  });
});
