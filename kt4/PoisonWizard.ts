import { Wizard } from "./Wizard";

export class PoisonWizard extends Wizard {
  constructor(public poisonDamage: number) {
    super();
  }

  describe(): string {
    return `Огненный маг, базовый урон 10 с дополнительным уроном от огня ${this.poisonDamage}`;
  }
}
