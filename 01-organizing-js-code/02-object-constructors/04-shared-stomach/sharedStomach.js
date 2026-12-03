export function Hamster(name) {
  this.name = name;
}

Hamster.prototype.stomach = [];

Hamster.prototype.eat = function (food) {
  this.stomach.push(food);
};
