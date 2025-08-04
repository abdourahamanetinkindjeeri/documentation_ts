/**
 * Utilisation des constructeurs, des méthodes et du mot-clé `this` dans les classes TypeScript.
 *
 * @remarks
 * Les constructeurs permettent d'initialiser les objets, les méthodes définissent les comportements,
 * et `this` fait référence à l'instance actuelle de la classe.
 *
 * @example
 * ```typescript
 * class Personne {
 *   nom: string;
 *
 *   constructor(nom: string) {
 *     this.nom = nom;
 *   }
 *
 *   saluer() {
 *     return `Bonjour, je m'appelle ${this.nom}`;
 *   }
 * }
 *
 * const personne = new Personne("Alice");
 * console.log(personne.saluer()); // Bonjour, je m'appelle Alice
 * ```
 *
 * @summary
 * Pourquoi : Pour initialiser les objets et définir leurs comportements.
 * Résout : Permet une initialisation et une manipulation cohérente des objets.
 * Quand l'utiliser : Lors de la création de classes et de leurs instances.
 */

class Personne {
  nom: string;

  constructor(nom: string) {
    this.nom = nom;
  }

  saluer() {
    return `Bonjour, je m'appelle ${this.nom}`;
  }
}

const personne = new Personne("Lamine");
console.log(personne.saluer());
