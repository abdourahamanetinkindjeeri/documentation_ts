/**
 * Utilisation de la méthode shift sur les tableaux.
 *
 * @remarks
 * shift supprime et retourne le premier élément du tableau.
 *
 * @example
 * ```typescript
 * let premierElement = tableau.shift();
 * ```
 *
 * @summary
 * Pourquoi : Pour supprimer et récupérer le premier élément d'un tableau.
 * Résout : Permet de traiter les éléments dans l'ordre FIFO (First In, First Out).
 * Quand l'utiliser : Quand vous devez traiter les éléments dans l'ordre d'arrivée.
 */

// Tableau de nombres
let nombres: number[] = [1, 2, 3, 4, 5];

// Supprimer le premier élément
let premierNombre: number | undefined = nombres.shift();
console.log(`Premier nombre supprimé: ${premierNombre}`); // 1
console.log(`Tableau après shift: ${nombres}`); // [2, 3, 4, 5]

// Supprimer plusieurs éléments un par un
let nombresCopie = [...nombres];
while (nombresCopie.length > 0) {
  let element = nombresCopie.shift();
  console.log(`Élément supprimé: ${element}`);
  console.log(`Tableau restant: ${nombresCopie}`);
}

// Tableau de chaînes
let fruits: string[] = ["pomme", "banane", "orange", "kiwi"];

// Supprimer le premier fruit
let premierFruit: string | undefined = fruits.shift();
console.log(`\nPremier fruit supprimé: ${premierFruit}`);
console.log(`Fruits restants: ${fruits}`);

// Tableau d'objets
interface Utilisateur {
  id: number;
  nom: string;
  age: number;
}

let utilisateurs: Utilisateur[] = [
  { id: 1, nom: "Jean", age: 25 },
  { id: 2, nom: "Marie", age: 30 },
  { id: 3, nom: "Pierre", age: 35 },
  { id: 4, nom: "Sophie", age: 28 }
];

// Supprimer le premier utilisateur
let premierUtilisateur: Utilisateur | undefined = utilisateurs.shift();
console.log("\nPremier utilisateur supprimé:", premierUtilisateur);
console.log("Utilisateurs restants:");
utilisateurs.forEach(u => console.log(`- ${u.nom} (${u.age} ans)`));

// Simulation d'une file d'attente (queue)
class FileAttente<T> {
  private elements: T[] = [];

  // Ajouter à la fin
  ajouter(element: T): void {
    this.elements.push(element);
  }

  // Retirer du début
  retirer(): T | undefined {
    return this.elements.shift();
  }

  // Voir le premier élément sans le retirer
  voirPremier(): T | undefined {
    return this.elements[0];
  }

  // Vérifier si la file est vide
  estVide(): boolean {
    return this.elements.length === 0;
  }

  // Obtenir la taille
  taille(): number {
    return this.elements.length;
  }

  // Afficher tous les éléments
  afficher(): void {
    console.log("File d'attente:", this.elements);
  }
}

// Utilisation de la file d'attente
console.log("\n=== FILE D'ATTENTE ===");
const file = new FileAttente<string>();

file.ajouter("Premier");
file.ajouter("Deuxième");
file.ajouter("Troisième");

console.log("File initiale:");
file.afficher();

console.log(`Premier élément: ${file.voirPremier()}`);
console.log(`Taille: ${file.taille()}`);

let elementRetire = file.retirer();
console.log(`Élément retiré: ${elementRetire}`);

console.log("File après retrait:");
file.afficher();

// Traitement de tous les éléments
console.log("\nTraitement de tous les éléments:");
while (!file.estVide()) {
  let element = file.retirer();
  console.log(`Traitement: ${element}`);
}

console.log(`File vide: ${file.estVide()}`);

// Fonction utilitaire pour traiter une file
function traiterFile<T>(file: FileAttente<T>, processeur: (element: T) => void): void {
  while (!file.estVide()) {
    const element = file.retirer();
    if (element !== undefined) {
      processeur(element);
    }
  }
}

// Utilisation de la fonction utilitaire
const fileNombres = new FileAttente<number>();
fileNombres.ajouter(1);
fileNombres.ajouter(2);
fileNombres.ajouter(3);

console.log("\nTraitement avec fonction utilitaire:");
traiterFile(fileNombres, (nombre) => {
  console.log(`Nombre traité: ${nombre * 2}`);
});

// Fonction utilitaire pour vider un tableau avec shift
function viderTableau<T>(tableau: T[]): T[] {
  const elements: T[] = [];
  while (tableau.length > 0) {
    const element = tableau.shift();
    if (element !== undefined) {
      elements.push(element);
    }
  }
  return elements;
}

// Utilisation de la fonction de vidage
let tableauAVider = [10, 20, 30, 40, 50];
let elementsVides = viderTableau(tableauAVider);
console.log(`\nÉléments vidés: ${elementsVides}`);
console.log(`Tableau vide: ${tableauAVider.length === 0}`); 