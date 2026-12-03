// Don't edit this file. Predict what each numbered console.log prints.

export function run() {
  const robot = {
    name: "Robo",
    getName() {
      return this?.name;
    },
    getNameArrow: () => this?.name,
  };

  console.log(robot.getName()); // #1

  const detached = robot.getName;
  console.log(detached()); // #2

  console.log(robot.getName.call({ name: "Other" })); // #3

  const bound = robot.getName.bind(robot);
  console.log(bound()); // #4

  console.log(bound.call({ name: "Other" })); // #5

  console.log(robot.getNameArrow()); // #6

  const twin = { name: "Twin", getName: robot.getName };
  console.log(twin.getName()); // #7
}
