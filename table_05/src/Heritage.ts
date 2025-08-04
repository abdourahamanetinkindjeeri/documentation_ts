/**
 * Utilisation de l'héritage en TypeScript.
 *
 * @remarks
 * L'héritage permet de créer des classes qui héritent des propriétés et méthodes d'autres classes.
 *
 * @example
 * ```typescript
 * class Enfant extends Parent {
 *   // Propriétés et méthodes spécifiques
 * }
 * ```
 *
 * @summary
 * Pourquoi : Pour réutiliser le code et créer des hiérarchies de classes.
 * Résout : Permet d'étendre les fonctionnalités des classes existantes.
 * Quand l'utiliser : Quand vous avez des classes avec des fonctionnalités communes.
 */

// Classe de base
class Animal {
  protected nom: string;
  protected age: number;

  constructor(nom: string, age: number) {
    this.nom = nom;
    this.age = age;
  }

  sePresenter(): string {
    return `Je m'appelle ${this.nom} et j'ai ${this.age} ans`;
  }

  faireDuBruit(): string {
    return "Un bruit quelconque";
  }
}

// Classe qui hérite d'Animal
class Chien extends Animal {
  private race: string;

  constructor(nom: string, age: number, race: string) {
    super(nom, age); // Appel du constructeur parent
    this.race = race;
  }

  // Surcharge de méthode
  faireDuBruit(): string {
    return "Wouf wouf !";
  }

  // Méthode spécifique à Chien
  aboyer(): string {
    return `${this.nom} aboie : ${this.faireDuBruit()}`;
  }

  // Getter pour la race
  getRace(): string {
    return this.race;
  }
}

// Autre classe qui hérite d'Animal
class Chat extends Animal {
  private couleur: string;

  constructor(nom: string, age: number, couleur: string) {
    super(nom, age);
    this.couleur = couleur;
  }

  faireDuBruit(): string {
    return "Miaou !";
  }

  ronronner(): string {
    return `${this.nom} ronronne doucement`;
  }

  getCouleur(): string {
    return this.couleur;
  }
}

// Classe abstraite
abstract class Vehicule {
  protected marque: string;
  protected modele: string;

  constructor(marque: string, modele: string) {
    this.marque = marque;
    this.modele = modele;
  }

  abstract demarrer(): string;

  getInfo(): string {
    return `${this.marque} ${this.modele}`;
  }
}

// Classe concrète qui hérite de Vehicule
class Voiture extends Vehicule {
  private carburant: string;

  constructor(marque: string, modele: string, carburant: string) {
    super(marque, modele);
    this.carburant = carburant;
  }

  demarrer(): string {
    return `La ${this.getInfo()} démarre avec du ${this.carburant}`;
  }

  getCarburant(): string {
    return this.carburant;
  }
}

// Utilisation des classes
const monChien = new Chien("Rex", 5, "Golden Retriever");
const monChat = new Chat("Mimi", 3, "Noir");
const maVoiture = new Voiture("Renault", "Clio", "essence");

console.log("=== Animaux ===");
console.log(monChien.sePresenter());
console.log(monChien.faireDuBruit());
console.log(monChien.aboyer());
console.log(`Race: ${monChien.getRace()}`);

console.log("\n" + monChat.sePresenter());
console.log(monChat.faireDuBruit());
console.log(monChat.ronronner());
console.log(`Couleur: ${monChat.getCouleur()}`);

console.log("\n=== Véhicule ===");
console.log(maVoiture.getInfo());
console.log(maVoiture.demarrer());
console.log(`Carburant: ${maVoiture.getCarburant()}`);

// Polymorphisme
const animaux: Animal[] = [monChien, monChat];

console.log("\n=== Polymorphisme ===");
animaux.forEach(animal => {
  console.log(`${animal.sePresenter()} - ${animal.faireDuBruit()}`);
}); 