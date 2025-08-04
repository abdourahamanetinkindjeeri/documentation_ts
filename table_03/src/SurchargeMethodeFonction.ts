/**
 * Utilisation de la surcharge de méthodes et fonctions en TypeScript.
 *
 * @remarks
 * La surcharge permet de définir plusieurs signatures pour une même fonction.
 *
 * @example
 * ```typescript
 * function ajouter(a: number, b: number): number;
 * function ajouter(a: string, b: string): string;
 * ```
 *
 * @summary
 * Pourquoi : Pour créer des fonctions qui acceptent différents types de paramètres.
 * Résout : Permet d'avoir une seule fonction pour différents cas d'usage.
 * Quand l'utiliser : Quand une fonction doit traiter différents types de paramètres.
 */

// Surcharge de fonction
function ajouter(a: number, b: number): number;
function ajouter(a: string, b: string): string;
function ajouter(a: any, b: any): any {
  if (typeof a === "number" && typeof b === "number") {
    return a + b;
  }
  if (typeof a === "string" && typeof b === "string") {
    return a + b;
  }
  throw new Error("Types non supportés");
}

// Surcharge avec paramètres optionnels
function formater(valeur: string): string;
function formater(valeur: number): string;
function formater(valeur: any): string {
  if (typeof valeur === "string") {
    return valeur.toUpperCase();
  }
  if (typeof valeur === "number") {
    return valeur.toFixed(2);
  }
  return String(valeur);
}

// Surcharge de méthode dans une classe
class Calculatrice {
  ajouter(a: number, b: number): number;
  ajouter(a: string, b: string): string;
  ajouter(a: any, b: any): any {
    if (typeof a === "number" && typeof b === "number") {
      return a + b;
    }
    if (typeof a === "string" && typeof b === "string") {
      return a + b;
    }
    throw new Error("Types non supportés");
  }
}

// Utilisation des surcharges
console.log("=== SURCHARGE DE FONCTIONS ===");

console.log(`Ajouter nombres: ${ajouter(5, 3)}`);
console.log(`Ajouter strings: ${ajouter("Hello", " World")}`);

console.log(`\nFormater string: ${formater("hello")}`);
console.log(`Formater number: ${formater(3.14159)}`);

console.log("\n=== SURCHARGE DE MÉTHODES ===");

const calc = new Calculatrice();
console.log(`Ajouter nombres: ${calc.ajouter(10, 5)}`);
console.log(`Ajouter strings: ${calc.ajouter("Bonjour", " TypeScript")}`); 