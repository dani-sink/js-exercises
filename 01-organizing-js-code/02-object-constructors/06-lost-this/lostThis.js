export function Counter() {
  this.count = 0;
}

Counter.prototype.increment = function () {
  this.count++;
};

// Simulates a button calling a handler n times.
export function clickTimes(handler, n) {
  for (let i = 0; i < n; i++) handler();
}

export function setupCounter() {
  const counter = new Counter();
  clickTimes(counter.increment.bind(counter), 3); // fix 1: bind
  return counter;
}

export function Greeter(greeting) {
  this.greeting = greeting;
}

Greeter.prototype.greet = function (name) {
  return `${this.greeting}, ${name}!`;
};

export function greetAll(names) {
  const greeter = new Greeter("Hello");
  return names.map((name) => greeter.greet(name)); // fix 2: arrow wrapper
}
