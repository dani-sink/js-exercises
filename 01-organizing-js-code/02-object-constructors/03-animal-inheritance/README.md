# 03 · Animal Inheritance

**Type:** Implement

Build two constructors where `Dog` inherits from `Animal`.

**`Animal(name)`**

- stores `name`
- `eat()` → `"Rex is eating"`
- `speak()` → `"Rex makes a sound"`

**`Dog(name, breed)`**

- stores `name` and `breed`
- inherits `eat()` from `Animal` (don't copy it)
- overrides `speak()` → `"Rex barks"`
- overriding must **not** change what a plain `Animal` says

All methods go on prototypes.

```bash
npm run test:watch -- animalInheritance
```

<details><summary>Hint 1: reusing the parent constructor</summary>

Inside `Dog`, `Animal.call(this, name)` runs `Animal`'s code with `this` set to the new dog.
</details>

<details><summary>Hint 2: linking the prototypes</summary>

`Object.setPrototypeOf(Dog.prototype, Animal.prototype)`. Never `Dog.prototype = Animal.prototype`: one test checks why.
</details>
