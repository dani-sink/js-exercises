export function Player(name, marker) {
  if (!new.target) {
    throw new Error("Player must be called with 'new'");
  }
  this.name = name;
  this.marker = marker;
}
