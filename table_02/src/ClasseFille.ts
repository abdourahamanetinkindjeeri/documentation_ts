/**
 * Création et utilisation des classes filles pour l'héritage.
 *
 * @remarks
 * Les classes filles héritent des propriétés et des méthodes des classes mères.
 *
 * @example
 * ```typescript
 * class Animal {
 *   constructor(public nom: string) {}
 *
 *   faireDuBruit() {
 *     console.log("Quelque bruit");
 *   }
 * }
 *
 * class Chien extends Animal {
 *   faireDuBruit() {
 *     console.log("Aboiement");
 *   }
 * }
 *
 * const chien = new Chien("Rex");
 * chien.faireDuBruit(); // Aboiement
 * ```
 *
 * @summary
 * Pourquoi : Pour réutiliser et étendre le comportement des classes existantes.
 * Résout : Permet la réutilisation du code et l'extension des fonctionnalités.
 * Quand l'utiliser : Lorsqu'une nouvelle classe est une version spécialisée d'une classe existante.
 */

class Animal {
  constructor(public nom: string) {}

  faireDuBruit() {
    console.log("Quelque bruit");
  }
}

class Chien extends Animal {
  faireDuBruit() {
    console.log("Aboiement");
  }
}

const chien = new Chien("Rex");
chien.faireDuBruit();
