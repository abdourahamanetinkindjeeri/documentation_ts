/**
 * Utilisation des classes génériques pour créer des composants réutilisables.
 *
 * @remarks
 * Les classes génériques permettent de créer des classes qui fonctionnent avec différents types.
 *
 * @example
 * ```typescript
 * class Boite<T> {
 *   constructor(private contenu: T) {}
 *
 *   obtenirContenu(): T {
 *     return this.contenu;
 *   }
 * }
 *
 * const boite = new Boite<string>("Contenu");
 * console.log(boite.obtenirContenu()); // Contenu
 * ```
 *
 * @summary
 * Pourquoi : Pour créer des composants réutilisables et flexibles.
 * Résout : Permet de travailler avec différents types de manière sécurisée.
 * Quand l'utiliser : Lorsqu'une classe doit fonctionner avec différents types de données.
 */

class Boite<T> {
  constructor(private contenu: T) {}

  obtenirContenu(): T {
    return this.contenu;
  }
}

const boite = new Boite<string>("Contenu");
console.log(boite.obtenirContenu());
const boiteBool = new Boite<boolean>(true);
const boiteObj = new Boite<{ nom: string }>({ nom: "Alice" });
const boiteArray = new Boite<string[] | null>(["a", "b"]);
