/**
 * Utilisation du type never en TypeScript.
 *
 * @remarks
 * never représente un type qui ne peut jamais avoir de valeur.
 *
 * @example
 * ```typescript
 * function erreurFatale(message: string): never {
 *   throw new Error(message);
 * }
 * ```
 *
 * @summary
 * Pourquoi : Pour indiquer qu'une fonction ne retourne jamais ou qu'un code est inaccessible.
 * Résout : Permet de détecter les erreurs de logique et d'améliorer la sécurité des types.
 * Quand l'utiliser : Pour les fonctions qui lèvent des erreurs ou les codes inaccessibles.
 */

// Fonction qui ne retourne jamais (lève une erreur)
function erreurFatale(message: string): never {
  throw new Error(message);
}

// Fonction qui ne retourne jamais (boucle infinie)
function boucleInfinie(): never {
  while (true) {
    console.log("Boucle infinie...");
  }
}

// Fonction avec type union et never
function traiterType(valeur: string | number): string {
  if (typeof valeur === "string") {
    return valeur.toUpperCase();
  }
  if (typeof valeur === "number") {
    return valeur.toString();
  }
  // Cette ligne ne sera jamais atteinte, donc never
  return erreurFatale("Type non supporté");
}

// Type guard avec never
function estString(valeur: unknown): valeur is string {
  return typeof valeur === "string";
}

function traiterValeur(valeur: unknown): string {
  if (isString(valeur)) {
    return valeur.toUpperCase();
  }
  // TypeScript sait que valeur est never ici
  return erreurFatale("Valeur doit être une string");
}

// Exhaustive checking avec never
type Forme = "cercle" | "carre" | "triangle";

function calculerAire(forme: Forme): number {
  switch (forme) {
    case "cercle":
      return Math.PI * 5 * 5;
    case "carre":
      return 5 * 5;
    case "triangle":
      return (5 * 5) / 2;
    default:
      // Si on ajoute un nouveau type à Forme, TypeScript détectera l'erreur
      const _exhaustiveCheck: never = forme;
      return _exhaustiveCheck;
  }
}

// Fonction qui retourne never dans certaines conditions
function diviser(a: number, b: number): number | never {
  if (b === 0) {
    return erreurFatale("Division par zéro");
  }
  return a / b;
}

// Type avec propriété never
interface Configuration {
  nom: string;
  valeur: string | never;
}

// Utilisation des fonctions never
console.log("=== TYPE NEVER ===");

try {
  console.log("Test de division normale:", diviser(10, 2));
  console.log("Test de division par zéro:");
  diviser(10, 0);
} catch (error) {
  console.log("Erreur attrapée:", error.message);
}

console.log("\nTest de traitement de type:");
console.log(`String: ${traiterType("hello")}`);
console.log(`Number: ${traiterType(42)}`);

console.log("\nTest de traitement de valeur:");
console.log(`String: ${traiterValeur("test")}`);

console.log("\nTest de calcul d'aire:");
console.log(`Aire cercle: ${calculerAire("cercle")}`);
console.log(`Aire carré: ${calculerAire("carre")}`);
console.log(`Aire triangle: ${calculerAire("triangle")}`);

// Exemple avec type guard
function traiterDonnees(donnees: unknown): string {
  if (typeof donnees === "string") {
    return donnees.toUpperCase();
  }
  if (typeof donnees === "number") {
    return donnees.toString();
  }
  // TypeScript sait que donnees est never ici
  return erreurFatale("Type non supporté");
}

console.log("\nTest de traitement de données:");
console.log(`String: ${traiterDonnees("hello")}`);
console.log(`Number: ${traiterDonnees(123)}`); 