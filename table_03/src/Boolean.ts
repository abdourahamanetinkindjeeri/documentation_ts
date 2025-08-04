/**
 * Utilisation du type Boolean en TypeScript.
 *
 * @remarks
 * Le type Boolean représente les valeurs logiques true et false.
 *
 * @example
 * ```typescript
 * let estActif: boolean = true;
 * let estVisible: boolean = false;
 * ```
 *
 * @summary
 * Pourquoi : Pour typer les valeurs logiques de manière explicite.
 * Résout : Assure la cohérence des types booléens dans l'application.
 * Quand l'utiliser : Pour toutes les variables contenant des valeurs logiques.
 */

// Déclarations de variables booléennes
let estVisible: boolean = false;
let estConnecte: boolean = true;
let estAdmin: boolean = false;

// Expressions booléennes
let peutAcceder: boolean = estConnecte && estActif;
let peutVoir: boolean = estVisible || estAdmin;
let estInactif: boolean = !estActif;

// Comparaisons qui retournent des booléens
const agePersonne: number = 25;
let estPersonneMajeur: boolean = agePersonne >= 18;
let estPersonneJeune: boolean = agePersonne < 30;

console.log(`Est visible: ${estVisible}`);
console.log(`Est connecté: ${estConnecte}`);
console.log(`Peut accéder: ${peutAcceder}`);
console.log(`Peut voir: ${peutVoir}`);
console.log(`Est inactif: ${estInactif}`);
console.log(`Est majeur: ${estPersonneMajeur}`);
console.log(`Est jeune: ${estPersonneJeune}`); 