import { Unit } from "./Unit";
import { UnitDecorator } from "./UnitDecorator";

export class Frost extends UnitDecorator {
  constructor(wrapped: Unit, public slowdown: number) {
    super(wrapped);
  }

  describe(): string {
    return `Огненный ${this.wrapped.kind()}, базовый урон ${this.baseDamage()} с дополнительным уроном от огня ${this.slowdown}`;
  }
}
