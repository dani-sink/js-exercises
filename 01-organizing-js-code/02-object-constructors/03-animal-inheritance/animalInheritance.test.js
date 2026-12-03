import { Animal, Dog } from "./animalInheritance.js";

describe("Animal", () => {
  test("stores its name and can eat", () => {
    const cat = new Animal("Tom");
    expect(cat.name).toBe("Tom");
    expect(cat.eat()).toBe("Tom is eating");
  });

  test.skip("can speak", () => {
    expect(new Animal("Tom").speak()).toBe("Tom makes a sound");
  });

  test.skip("methods live on Animal.prototype", () => {
    const cat = new Animal("Tom");
    expect(Object.hasOwn(cat, "eat")).toBe(false);
    expect(Object.hasOwn(cat, "speak")).toBe(false);
  });
});

describe("Dog", () => {
  test.skip("stores name and breed", () => {
    const dog = new Dog("Rex", "Beagle");
    expect(dog.name).toBe("Rex");
    expect(dog.breed).toBe("Beagle");
  });

  test.skip("inherits eat() from Animal without copying it", () => {
    const dog = new Dog("Rex", "Beagle");
    expect(dog.eat()).toBe("Rex is eating");
    expect(Object.hasOwn(dog, "eat")).toBe(false);
    expect(Object.hasOwn(Dog.prototype, "eat")).toBe(false);
  });

  test.skip("overrides speak()", () => {
    expect(new Dog("Rex", "Beagle").speak()).toBe("Rex barks");
  });

  test.skip("overriding speak() doesn't change plain animals", () => {
    new Dog("Rex", "Beagle");
    expect(new Animal("Tom").speak()).toBe("Tom makes a sound");
  });

  test.skip("Dog.prototype is linked to Animal.prototype, not the same object", () => {
    expect(Object.getPrototypeOf(Dog.prototype)).toBe(Animal.prototype);
    expect(Dog.prototype).not.toBe(Animal.prototype);
  });

  test.skip("a dog is both a Dog and an Animal", () => {
    const dog = new Dog("Rex", "Beagle");
    expect(dog).toBeInstanceOf(Dog);
    expect(dog).toBeInstanceOf(Animal);
  });
});
