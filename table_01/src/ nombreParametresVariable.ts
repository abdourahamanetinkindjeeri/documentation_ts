/**
 * Crée des fonctions qui peuvent accepter un nombre variable d'arguments.
 *
 * @remarks
 * Cela permet de créer des fonctions flexibles qui peuvent gérer un nombre variable d'entrées sans avoir à définir chaque paramètre individuellement.
 
 *
 * @summary
 * Pourquoi : Pour créer des fonctions flexibles.
 * Résout : Permet de gérer un nombre variable d'arguments.
 * Quand l'utiliser : Pour des fonctions comme les calculs mathématiques ou les manipulations de listes.
 */

function somme(...nombres: number[]): number {
  return nombres.reduce((total, nombre) => total + nombre, 0);
}
