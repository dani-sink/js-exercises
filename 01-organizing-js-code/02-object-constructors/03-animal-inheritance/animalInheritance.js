export function Animal(name) {
  this.name = name;
}

Animal.prototype.eat = function () {
  return `${this.name} is eating`;
};

Animal.prototype.speak = function () {
  return `${this.name} makes a sound`;
};

export function Dog(name, breed) {
  Animal.call(this, name); // run Animal's setup on this dog
  this.breed = breed;
}

// Link the chain BEFORE adding Dog's own methods or creating dogs.
Object.setPrototypeOf(Dog.prototype, Animal.prototype);

Dog.prototype.speak = function () {
  return `${this.name} barks`;
};
