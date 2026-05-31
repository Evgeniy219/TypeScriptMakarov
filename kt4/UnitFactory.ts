import { Unit } from "./Unit";

/** Базовая фабрика: три типа бойцов для одной стихии */
export abstract class UnitFactory {
  abstract createWarrior(): Unit;
  abstract createWizard(): Unit;
  abstract createArcher(): Unit;
}
