/**
 * Utilisation de la méthode pop sur les tableaux.
 *
 * @remarks
 * pop supprime et retourne le dernier élément du tableau.
 *
 * @example
 * ```typescript
 * let dernierElement = tableau.pop();
 * ```
 *
 * @summary
 * Pourquoi : Pour supprimer et récupérer le dernier élément d'un tableau.
 * Résout : Permet de traiter les éléments dans l'ordre LIFO (Last In, First Out).
 * Quand l'utiliser : Quand vous devez traiter les éléments dans l'ordre inverse d'arrivée.
 */

// Tableau de nombres
let nombres: number[] = [1, 2, 3, 4, 5];

// Supprimer le dernier élément
let dernierNombre: number | undefined = nombres.pop();
console.log(`Dernier nombre supprimé: ${dernierNombre}`); // 5
console.log(`Tableau après pop: ${nombres}`); // [1, 2, 3, 4]

// Supprimer plusieurs éléments un par un
let nombresCopie = [...nombres];
while (nombresCopie.length > 0) {
  let element = nombresCopie.pop();
  console.log(`Élément supprimé: ${element}`);
  console.log(`Tableau restant: ${nombresCopie}`);
}

// Tableau de chaînes
let fruits: string[] = ["pomme", "banane", "orange", "kiwi"];

// Supprimer le dernier fruit
let dernierFruit: string | undefined = fruits.pop();
console.log(`\nDernier fruit supprimé: ${dernierFruit}`);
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

// Supprimer le dernier utilisateur
let dernierUtilisateur: Utilisateur | undefined = utilisateurs.pop();
console.log("\nDernier utilisateur supprimé:", dernierUtilisateur);
console.log("Utilisateurs restants:");
utilisateurs.forEach(u => console.log(`- ${u.nom} (${u.age} ans)`));

// Simulation d'une pile (stack)
class Pile<T> {
  private elements: T[] = [];

  // Ajouter au sommet
  empiler(element: T): void {
    this.elements.push(element);
  }

  // Retirer du sommet
  depiler(): T | undefined {
    return this.elements.pop();
  }

  // Voir le sommet sans le retirer
  voirSommet(): T | undefined {
    return this.elements[this.elements.length - 1];
  }

  // Vérifier si la pile est vide
  estVide(): boolean {
    return this.elements.length === 0;
  }

  // Obtenir la taille
  taille(): number {
    return this.elements.length;
  }

  // Afficher tous les éléments
  afficher(): void {
    console.log("Pile:", this.elements);
  }
}

// Utilisation de la pile
console.log("\n=== PILE ===");
const pile = new Pile<string>();

pile.empiler("Premier");
pile.empiler("Deuxième");
pile.empiler("Troisième");

console.log("Pile initiale:");
pile.afficher();

console.log(`Sommet: ${pile.voirSommet()}`);
console.log(`Taille: ${pile.taille()}`);

let elementDepile = pile.depiler();
console.log(`Élément dépilé: ${elementDepile}`);

console.log("Pile après dépilage:");
pile.afficher();

// Traitement de tous les éléments
console.log("\nTraitement de tous les éléments:");
while (!pile.estVide()) {
  let element = pile.depiler();
  console.log(`Traitement: ${element}`);
}

console.log(`Pile vide: ${pile.estVide()}`);

// Fonction utilitaire pour traiter une pile
function traiterPile<T>(pile: Pile<T>, processeur: (element: T) => void): void {
  while (!pile.estVide()) {
    const element = pile.depiler();
    if (element !== undefined) {
      processeur(element);
    }
  }
}

// Utilisation de la fonction utilitaire
const pileNombres = new Pile<number>();
pileNombres.empiler(1);
pileNombres.empiler(2);
pileNombres.empiler(3);

console.log("\nTraitement avec fonction utilitaire:");
traiterPile(pileNombres, (nombre) => {
  console.log(`Nombre traité: ${nombre * 2}`);
});

// Fonction utilitaire pour vider un tableau avec pop
function viderTableau<T>(tableau: T[]): T[] {
  const elements: T[] = [];
  while (tableau.length > 0) {
    const element = tableau.pop();
    if (element !== undefined) {
      elements.unshift(element); // Ajouter au début pour garder l'ordre
    }
  }
  return elements;
}

// Utilisation de la fonction de vidage
let tableauAVider = [10, 20, 30, 40, 50];
let elementsVides = viderTableau(tableauAVider);
console.log(`\nÉléments vidés: ${elementsVides}`);
console.log(`Tableau vide: ${tableauAVider.length === 0}`);

// Fonction utilitaire pour obtenir les N derniers éléments
function obtenirDerniersElements<T>(tableau: T[], nombre: number): T[] {
  const elements: T[] = [];
  const copie = [...tableau];
  
  for (let i = 0; i < nombre && copie.length > 0; i++) {
    const element = copie.pop();
    if (element !== undefined) {
      elements.unshift(element);
    }
  }
  
  return elements;
}

// Utilisation de la fonction pour obtenir les derniers éléments
let nombresOriginaux = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let troisDerniers = obtenirDerniersElements(nombresOriginaux, 3);
console.log(`\nTrois derniers éléments: ${troisDerniers}`);

// Fonction utilitaire pour inverser un tableau avec pop
function inverserTableau<T>(tableau: T[]): T[] {
  const inverse: T[] = [];
  const copie = [...tableau];
  
  while (copie.length > 0) {
    const element = copie.pop();
    if (element !== undefined) {
      inverse.push(element);
    }
  }
  
  return inverse;
}

// Utilisation de la fonction d'inversion
let tableauAInverser = [1, 2, 3, 4, 5];
let tableauInverse = inverserTableau(tableauAInverser);
console.log(`\nTableau original: ${tableauAInverser}`);
console.log(`Tableau inversé: ${tableauInverse}`); 