/**
 * Utilisation du type Number en TypeScript.
 *
 * @remarks
 * Le type Number représente les valeurs numériques, y compris les entiers et les décimaux.
 *
 * @example
 * ```typescript
 * let age: number = 25;
 * let prix: number = 19.99;
 * let temperature: number = -5.5;
 * ```
 *
 * @summary
 * Pourquoi : Pour typer les valeurs numériques de manière explicite.
 * Résout : Assure la cohérence des types numériques dans l'application.
 * Quand l'utiliser : Pour toutes les variables contenant des nombres.
 */

// Déclarations de variables numériques
let ageNumber: number = 25;
let prixNumber: number = 19.99;
let temperatureNumber: number = -5.5;
let populationNumber: number = 1000000;

// Opérations mathématiques
let resultatNumber: number = ageNumber + 5;
let produitNumber: number = prixNumber * 2;
let divisionNumber: number = populationNumber / 1000;

console.log(`Âge: ${ageNumber}`);
console.log(`Prix: ${prixNumber}€`);
console.log(`Température: ${temperatureNumber}°C`);
console.log(`Résultat: ${resultatNumber}`);
console.log(`Produit: ${produitNumber}€`);
console.log(`Division: ${divisionNumber}`); 