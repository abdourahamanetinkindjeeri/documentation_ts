/**
 * Utilisation des tableaux (Array) en TypeScript.
 *
 * @remarks
 * Les tableaux permettent de stocker des collections de valeurs du même type.
 *
 * @example
 * ```typescript
 * let nombre: number[] = [1, 2, 3, 4, 5];
 * let noms: string[] = ["Jean", "Marie", "Pierre"];
 * ```
 *
 * @summary
 * Pourquoi : Pour stocker des collections de données du même type.
 * Résout : Permet de manipuler des listes de valeurs de manière organisée.
 * Quand l'utiliser : Pour stocker des collections de données.
 */

// Déclarations de tableaux typés
let nombreArray: number[] = [1, 2, 3, 4, 5];
let nomsArray: string[] = ["Jean", "Marie", "Pierre"];
let booleensArray: boolean[] = [true, false, true];

// Tableaux avec générique
let agesArray: Array<number> = [25, 30, 35, 40];
let emailsArray: Array<string> = ["jean@example.com", "marie@example.com"];

// Accès aux éléments
let premierNombreArray: number = nombreArray[0];
let dernierNomArray: string = nomsArray[nomsArray.length - 1];

// Modification des tableaux
nombreArray.push(6);
nomsArray.unshift("Sophie");
agesArray.splice(1, 1);

// Méthodes de tableau
let longueurArray: number = nombreArray.length;
let sommeArray: number = nombreArray.reduce((acc, val) => acc + val, 0);
let nomsMajusculesArray: string[] = nomsArray.map(nom => nom.toUpperCase());
let nombrePairsArray: number[] = nombreArray.filter(n => n % 2 === 0);

console.log(`nombre: ${nombreArray}`);
console.log(`Noms: ${nomsArray}`);
console.log(`Premier nombre: ${premierNombreArray}`);
console.log(`Dernier nom: ${dernierNomArray}`);
console.log(`Longueur: ${longueurArray}`);
console.log(`Somme: ${sommeArray}`);
console.log(`Noms en majuscules: ${nomsMajusculesArray}`);
console.log(`nombre pairs: ${nombrePairsArray}`); 