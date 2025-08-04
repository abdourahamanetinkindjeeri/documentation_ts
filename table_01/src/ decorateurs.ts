/**
 * Ajoute des fonctionnalités supplémentaires aux classes et aux méthodes.
 *
 * @remarks
 * Cela permet d'ajouter des comportements supplémentaires aux classes et aux méthodes de manière modulaire et réutilisable.
 *
 * @example
 * ```typescript
 * function logExecutionTime(cible: any, nomMethode: string, descripteur: PropertyDescriptor) {
 *   const methodeOriginale = descripteur.value;
 *   descripteur.value = function (...args: any[]) {
 *     console.time(nomMethode);
 *     const resultat = methodeOriginale.apply(this, args);
 *     console.timeEnd(nomMethode);
 *     return resultat;
 *   };
 *   return descripteur;
 * }
 *
 * class Calculatrice {
 *   @logExecutionTime
 *   additionner(a: number, b: number): number {
 *     return a + b;
 *   }
 * }
 * ```
 *
 * @summary
 * Pourquoi : Pour ajouter des fonctionnalités transversales.
 * Résout : Ajoute des comportements supplémentaires de manière modulaire.
 * Quand l'utiliser : Pour le logging, la validation, ou la gestion des erreurs.
 */

function logExecutionTime(
  cible: any,
  nomMethode: string,
  descripteur: PropertyDescriptor
) {
  const methodeOriginale = descripteur.value;
  descripteur.value = function (...args: any[]) {
    console.time(nomMethode);
    const resultat = methodeOriginale.apply(this, args);
    console.timeEnd(nomMethode);
    return resultat;
  };
  return descripteur;
}

class Calculatrice {
  @logExecutionTime
  additionner(a: number, b: number): number {
    return a + b;
  }
}
