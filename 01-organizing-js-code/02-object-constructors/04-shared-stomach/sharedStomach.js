export function Hamster(name) {
  this.name = name;
  this.stomach = []; // per-instance state lives on the instance
}

Hamster.prototype.eat = function (food) {
  this.stomach.push(food);
};
