import { Player } from "./newGuard.js";

describe("Player new guard", () => {
  test("calling Player without new throws an error that mentions `new`", () => {
    expect(() => Player("Ada", "X")).toThrow(/new/i);
  });

  test.skip("it throws a real Error object", () => {
    let caught;
    try {
      Player("Ada", "X");
    } catch (err) {
      caught = err;
    }
    expect(caught).toBeInstanceOf(Error);
  });

  test.skip("calling it with .call() on some object is also rejected", () => {
    const target = {};
    expect(() => Player.call(target, "Ada", "X")).toThrow(/new/i);
    expect(target).toEqual({}); // guard runs before anything is set
  });

  test.skip("new Player still works", () => {
    const player = new Player("Ada", "X");
    expect(player.name).toBe("Ada");
    expect(player.marker).toBe("X");
    expect(player).toBeInstanceOf(Player);
  });
});
