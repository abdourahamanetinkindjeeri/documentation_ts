/**
 * Utilisation du type String en TypeScript.
 *
 * @remarks
 * Le type String représente les chaînes de caractères.
 *
 * @example
 * ```typescript
 * let nom: string = "Jean";
 * let message: string = "Bonjour le monde !";
 * ```
 *
 * @summary
 * Pourquoi : Pour typer les chaînes de caractères de manière explicite.
 * Résout : Assure la cohérence des types de chaînes dans l'application.
 * Quand l'utiliser : Pour toutes les variables contenant du texte.
 */

// Déclarations de variables string
let nomString: string = "Jean";
let prenomString: string = "Marie";
let messageString: string = "Bonjour le monde !";
let emailString: string = "contact@example.com";

// Concaténation de chaînes
let nomCompletString: string = prenomString + " " + nomString;
let salutationString: string = `Bonjour ${prenomString} ${nomString}`;

// Méthodes de chaîne
let longueurString: number = nomString.length;
let majusculesString: string = nomString.toUpperCase();
let minusculesString: string = prenomString.toLowerCase();
let sousChaineString: string = messageString.substring(0, 7);

console.log(`Nom: ${nomString}`);
console.log(`Prénom: ${prenomString}`);
console.log(`Message: ${messageString}`);
console.log(`Nom complet: ${nomCompletString}`);
console.log(`Salutation: ${salutationString}`);
console.log(`Longueur du nom: ${longueurString}`);
console.log(`Nom en majuscules: ${majusculesString}`);
console.log(`Prénom en minuscules: ${minusculesString}`);
console.log(`Sous-chaîne: ${sousChaineString}`); 