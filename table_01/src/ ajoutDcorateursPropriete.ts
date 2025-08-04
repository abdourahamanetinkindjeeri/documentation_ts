/**
 * Ajoute des métadonnées ou des comportements supplémentaires aux propriétés de classe.
 *
 * @remarks
 * Cela permet d'étendre les fonctionnalités des propriétés de classe de manière modulaire et réutilisable.
 *
 *
 * @summary
 * Pourquoi : Pour étendre les fonctionnalités des propriétés.
 * Résout : Ajoute des comportements supplémentaires aux propriétés.
 * Quand l'utiliser : Pour la validation ou la transformation des données.
 */

function enumerable(value: boolean) {
  return function (
    target: any,
    propertyKey: string,
    descriptor: PropertyDescriptor
  ) {
    descriptor.enumerable = value;
  };
}

class Exemple {
  @enumerable(false)
  methode() {}
}
