/**
 * Définition et utilisation des interfaces et des classes concrètes.
 *
 * @remarks
 * Les interfaces définissent des contrats que les classes doivent respecter, tandis que les classes concrètes
 * fournissent l'implémentation.
 *
 *
 * @summary
 * Pourquoi : Pour définir des contrats et des implémentations.
 * Résout : Permet une conception modulaire et extensible.
 * Quand l'utiliser : Pour définir des comportements communs et assurer la cohérence entre les classes.
 */

interface Forme {
  aire(): number;
}

class Carre implements Forme {
  constructor(private cote: number) {}

  aire() {
    return this.cote ** 2;
  }
}

const carre = new Carre(10);
console.log(carre.aire());
