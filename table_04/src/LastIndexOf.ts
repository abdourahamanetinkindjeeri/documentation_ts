/**
 * Utilisation de la méthode lastIndexOf sur les tableaux.
 *
 * @remarks
 * lastIndexOf retourne l'index du dernier élément trouvé dans le tableau, ou -1 si non trouvé.
 *
 * @example
 * ```typescript
 * let index = tableau.lastIndexOf(element);
 * ```
 *
 * @summary
 * Pourquoi : Pour trouver la dernière position d'un élément dans un tableau.
 * Résout : Permet de localiser la dernière occurrence d'un élément.
 * Quand l'utiliser : Quand vous devez savoir la dernière position d'un élément.
 */

// Tableau avec des éléments dupliqués
let valeursLastIndexOf: number[] = [10, 20, 30, 40, 30, 50, 30, 60];

// Recherche de la dernière occurrence
let dernierIndex30: number = valeursLastIndexOf.lastIndexOf(30);
let dernierIndex100: number = valeursLastIndexOf.lastIndexOf(100);
let dernierIndex30Avant5: number = valeursLastIndexOf.lastIndexOf(30, 4);

console.log(`Dernier index de 30: ${dernierIndex30}`); // 6
console.log(`Dernier index de 100: ${dernierIndex100}`); // -1 (non trouvé)
console.log(`Dernier index de 30 avant position 5: ${dernierIndex30Avant5}`); // 4

// Tableau de chaînes avec doublons
let termesLastIndexOf: string[] = ["bonjour", "le", "monde", "bonjour", "typescript", "bonjour"];

let dernierIndexBonjour: number = termesLastIndexOf.lastIndexOf("bonjour");
let dernierIndexMonde: number = termesLastIndexOf.lastIndexOf("monde");
let dernierIndexBonjourAvant3: number = termesLastIndexOf.lastIndexOf("bonjour", 2);

console.log(`Dernier index de 'bonjour': ${dernierIndexBonjour}`); // 5
console.log(`Dernier index de 'monde': ${dernierIndexMonde}`); // 2
console.log(`Dernier index de 'bonjour' avant position 3: ${dernierIndexBonjourAvant3}`); // 0

// Tableau d'objets (attention: lastIndexOf ne fonctionne pas avec les objets)
let objetsLastIndexOf: any[] = [
  { id: 1, nom: "Jean" },
  { id: 2, nom: "Marie" },
  { id: 1, nom: "Pierre" }
];

// Pour les objets, on doit utiliser findLastIndex
let dernierIndexId1: number = objetsLastIndexOf.findLastIndex(obj => obj.id === 1);
console.log(`Dernier index avec id 1: ${dernierIndexId1}`); // 2

// Fonction utilitaire pour trouver la dernière occurrence
function trouverDerniereOccurrence<T>(tableau: T[], element: T): number {
  return tableau.lastIndexOf(element);
}

console.log(`Dernière occurrence de 30: ${trouverDerniereOccurrence(valeursLastIndexOf, 30)}`);
console.log(`Dernière occurrence de 'bonjour': ${trouverDerniereOccurrence(termesLastIndexOf, "bonjour")}`); 