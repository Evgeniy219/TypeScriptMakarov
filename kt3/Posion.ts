import { Unit } from "./Unit";
import { UnitDecorator } from "./UnitDecorator";

export class Posion extends UnitDecorator {
  constructor(wrapped: Unit, public poisonDamage: number) {
    super(wrapped);
  }

  describe(): string {
    return `Юнит использующий яд, базовый вид ${this.wrapped.kind()}, базовый урон ${this.baseDamage()} с периодическим уроном от яда ${this.poisonDamage}`;
  }
}
