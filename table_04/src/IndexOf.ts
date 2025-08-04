/**
 * Utilisation de la méthode indexOf sur les tableaux.
 *
 * @remarks
 * indexOf retourne l'index du premier élément trouvé dans le tableau, ou -1 si non trouvé.
 *
 *
 * @summary
 * Pourquoi : Pour trouver la position d'un élément dans un tableau.
 * Résout : Permet de localiser des éléments dans une collection.
 * Quand l'utiliser : Quand vous devez savoir si un élément existe et à quelle position.
 */

// Tableau de nombres
let valeursIndexOf: number[] = [10, 20, 30, 40, 50, 30, 60];

// Recherche d'éléments
let index30: number = valeursIndexOf.indexOf(30);
let index100: number = valeursIndexOf.indexOf(100);
let index30Apres2: number = valeursIndexOf.indexOf(30, 3);

console.log(`Index de 30: ${index30}`); // 2
console.log(`Index de 100: ${index100}`); // -1 (non trouvé)
console.log(`Index de 30 après position 3: ${index30Apres2}`); // 5

// Tableau de chaînes
let legume: string[] = ["pomme", "banane", "orange", "pomme", "kiwi"];

let indexPomme: number = legume.indexOf("pomme");
let indexOrange: number = legume.indexOf("orange");
let indexPommeApres1: number = legume.indexOf("pomme", 1);

console.log(`Index de 'pomme': ${indexPomme}`); // 0
console.log(`Index de 'orange': ${indexOrange}`); // 2
console.log(`Index de 'pomme' après position 1: ${indexPommeApres1}`); // 3

// Vérification d'existence
function contientElement<T>(tableau: T[], element: T): boolean {
  return tableau.indexOf(element) !== -1;
}

console.log(`Contient 30: ${contientElement(valeursIndexOf, 30)}`); // true
console.log(`Contient 100: ${contientElement(valeursIndexOf, 100)}`); // false
console.log(`Contient 'banane': ${contientElement(legume, "banane")}`); // true
