import { Archer } from "./Archer";
import { Fire } from "./Fire";
import { Frost } from "./Frost";
import { Warrior } from "./Warrior";
import { Wizard } from "./Wizard";
import { Unit } from "./Unit";
import { Posion } from "./Posion";

function rnd(n: number) {
  return Math.floor(Math.random() * n);
}

function randomBase(): Unit {
  const x = rnd(3);
  if (x === 0) return new Warrior();
  if (x === 1) return new Archer();
  return new Wizard();
}

function addElement(u: Unit): Unit {
  const x = rnd(3);
  if (x === 0) return new Fire(u, 8 + rnd(5));
  if (x === 1) return new Frost(u, 20 + rnd(20));
  return new Posion(u, 3 + rnd(4));
}

const list: Unit[] = [];
for (let i = 0; i < 6; i++) {
  list.push(addElement(randomBase()));
}

for (const u of list) {
  console.log(u.describe());
}
