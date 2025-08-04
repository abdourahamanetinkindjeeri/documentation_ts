/**
 * Définition et utilisation des interfaces et des classes concrètes.
 *
 * @remarks
 * Les interfaces définissent des contrats que les classes doivent respecter, tandis que les classes concrètes
 * fournissent l'implémentation.
 *
 * @example
 * ```typescript
 * interface Forme {
 *   aire(): number;
 * }
 *
 * class Rectangle implements Forme {
 *   constructor(private largeur: number, private hauteur: number) {}
 *
 *   aire() {
 *     return this.largeur * this.hauteur;
 *   }
 * }
 *
 * const rectangle = new Rectangle(10, 20);
 * console.log(rectangle.aire()); // 200
 * ```
 *
 * @summary
 * Pourquoi : Pour définir des contrats et des implémentations.
 * Résout : Permet une conception modulaire et extensible.
 * Quand l'utiliser : Pour définir des comportements communs et assurer la cohérence entre les classes.
 */

interface Forme {
  aire(): number;
}

class Rectangle implements Forme {
  constructor(private largeur: number, private hauteur: number) {}

  aire() {
    return this.largeur * this.hauteur;
  }
}

const rectangle = new Rectangle(10, 20);
console.log(rectangle.aire());
