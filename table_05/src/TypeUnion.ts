/**
 * Utilisation des types union en TypeScript.
 *
 * @remarks
 * Les types union permettent de définir un type qui peut être l'un de plusieurs types.
 *
 * @example
 * ```typescript
 * type StringOrNumber = string | number;
 * ```
 *
 * @summary
 * Pourquoi : Pour créer des types flexibles qui acceptent plusieurs types.
 * Résout : Permet de gérer des valeurs qui peuvent être de différents types.
 * Quand l'utiliser : Quand une variable peut avoir plusieurs types possibles.
 */

// Types union simples
type StringOrNumberUnion = string | number;
type BooleanOrNullUnion = boolean | null;
type NumberOrUndefinedUnion = number | undefined;

// Variables avec types union
let valeurUnion: StringOrNumberUnion = "hello";
let flagUnion: BooleanOrNullUnion = true;
let nombreUnion: NumberOrUndefinedUnion = 42;

// Fonction qui accepte un type union
function afficherValeurUnion(valeur: StringOrNumberUnion): void {
  console.log(`Valeur: ${valeur} (type: ${typeof valeur})`);
}

// Fonction qui retourne un type union
function obtenirValeurUnion(condition: boolean): StringOrNumberUnion {
  return condition ? "texte" : 123;
}

// Types union avec des littéraux
type StatusUnion = "actif" | "inactif" | "en_attente";
type DirectionUnion = "nord" | "sud" | "est" | "ouest";
type RoleUnion = "admin" | "user" | "guest";

// Interface avec propriétés de type union
interface UtilisateurUnion {
  id: number;
  nom: string;
  status: StatusUnion;
  role: RoleUnion;
}

// Types union avec des objets
type FormeUnion = 
  | { type: "cercle"; rayon: number }
  | { type: "rectangle"; largeur: number; hauteur: number }
  | { type: "carre"; cote: number };

// Fonction qui traite différents types d'objets
function calculerAireUnion(forme: FormeUnion): number {
  switch (forme.type) {
    case "cercle":
      return Math.PI * forme.rayon * forme.rayon;
    case "rectangle":
      return forme.largeur * forme.hauteur;
    case "carre":
      return forme.cote * forme.cote;
  }
}

// Types union avec des fonctions
type CallbackUnion = (data: string) => void | ((data: number) => void);

// Fonction générique avec type union
function traiterDonneesUnion<T extends string | number>(donnees: T): T {
  if (typeof donnees === "string") {
    return donnees.toUpperCase() as T;
  } else {
    return (donnees * 2) as T;
  }
}

// Utilisation des types union
let utilisateurUnion: UtilisateurUnion = {
  id: 1,
  nom: "Jean",
  status: "actif",
  role: "user"
};

let cercleUnion: FormeUnion = { type: "cercle", rayon: 5 };
let rectangleUnion: FormeUnion = { type: "rectangle", largeur: 10, hauteur: 5 };
let carreUnion: FormeUnion = { type: "carre", cote: 7 };

console.log("=== Types Union Simples ===");
afficherValeurUnion("hello");
afficherValeurUnion(42);
afficherValeurUnion(obtenirValeurUnion(true));
afficherValeurUnion(obtenirValeurUnion(false));

console.log("\n=== Utilisateur ===");
console.log(`Status: ${utilisateurUnion.status}`);
console.log(`Role: ${utilisateurUnion.role}`);

console.log("\n=== Calcul d'aires ===");
console.log(`Aire du cercle: ${calculerAireUnion(cercleUnion)}`);
console.log(`Aire du rectangle: ${calculerAireUnion(rectangleUnion)}`);
console.log(`Aire du carré: ${calculerAireUnion(carreUnion)}`);

console.log("\n=== Traitement de données ===");
console.log(`Traitement string: ${traiterDonneesUnion("hello")}`);
console.log(`Traitement number: ${traiterDonneesUnion(10)}`);

// Type guard pour vérifier le type
function estStringUnion(valeur: StringOrNumberUnion): valeur is string {
  return typeof valeur === "string";
}

function traiterAvecTypeGuardUnion(valeur: StringOrNumberUnion): void {
  if (estStringUnion(valeur)) {
    console.log(`String en majuscules: ${valeur.toUpperCase()}`);
  } else {
    console.log(`Nombre doublé: ${valeur * 2}`);
  }
}

console.log("\n=== Type Guards ===");
traiterAvecTypeGuardUnion("typescript");
traiterAvecTypeGuardUnion(25); 