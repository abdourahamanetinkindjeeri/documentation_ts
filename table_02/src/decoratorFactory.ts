/**
 * Création et utilisation des factories de décorateurs pour créer des décorateurs personnalisés.
 *
 * @remarks
 * Les factories de décorateurs permettent de créer des décorateurs avec des paramètres personnalisés.
 *

 *
 * @summary
 * Pourquoi : Pour créer des décorateurs personnalisés et réutilisables.
 * Résout : Permet d'ajouter des comportements supplémentaires de manière modulaire.
 * Quand l'utiliser : Pour ajouter des fonctionnalités transversales comme le logging ou la validation.
 */

function logExecutionTime(message: string) {
  return function (
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor
  ) {
    const originalMethod = descriptor.value;

    descriptor.value = function (...args: any[]) {
      console.time(message);
      const result = originalMethod.apply(this, args);
      console.timeEnd(message);
      return result;
    };

    return descriptor;
  };
}

class Calculatrice {
  @logExecutionTime("Calcul du temps d'exécution")
  additionner(a: number, b: number): number {
    return a + b;
  }
}

const calculatrice = new Calculatrice();
calculatrice.additionner(2, 3);
