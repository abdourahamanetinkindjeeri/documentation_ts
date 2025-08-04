/**
 * Utilisation du type unknown en TypeScript.
 *
 * @remarks
 * unknown est le type le plus sûr pour les valeurs dont le type est inconnu.
 *
 * @example
 * ```typescript
 * let valeur: unknown = "hello";
 * ```
 *
 * @summary
 * Pourquoi : Pour gérer les valeurs de type inconnu de manière sûre.
 * Résout : Évite les erreurs de type en forçant la vérification avant utilisation.
 * Quand l'utiliser : Quand vous recevez des données de type inconnu.
 */

// Variable de type unknown
let valeurInconnue: unknown = "hello world";

// Erreur : on ne peut pas utiliser unknown directement
// console.log(valeurInconnue.toUpperCase()); // Erreur TypeScript

// Vérification de type avant utilisation
if (typeof valeurInconnue === "string") {
  console.log(valeurInconnue.toUpperCase()); // OK
}

// Fonction qui retourne unknown
function recupererDonnees(): unknown {
  return Math.random() > 0.5 ? "texte" : 42;
}

let donnees: unknown = recupererDonnees();

// Type guards pour unknown
function estString(valeur: unknown): valeur is string {
  return typeof valeur === "string";
}

function estNumber(valeur: unknown): valeur is number {
  return typeof valeur === "number";
}

function estArray(valeur: unknown): valeur is any[] {
  return Array.isArray(valeur);
}

// Utilisation des type guards
if (estString(donnees)) {
  console.log(`String: ${donnees.toUpperCase()}`);
} else if (estNumber(donnees)) {
  console.log(`Number: ${donnees * 2}`);
} else {
  console.log(`Autre type: ${typeof donnees}`);
}

// Fonction générique avec unknown
function traiterDonneesInconnues<T>(donnees: unknown): T | null {
  if (typeof donnees === "string") {
    return donnees.toUpperCase() as T;
  }
  if (typeof donnees === "number") {
    return (donnees * 2) as T;
  }
  return null;
}

// Utilisation de la fonction
let resultatString = traiterDonneesInconnues<string>("hello");
let resultatNumber = traiterDonneesInconnues<number>(42);

console.log(`Résultat string: ${resultatString}`);
console.log(`Résultat number: ${resultatNumber}`);

// Interface avec propriété unknown
interface Configuration {
  nom: string;
  parametres: unknown;
}

let config: Configuration = {
  nom: "app",
  parametres: { theme: "dark", lang: "fr" }
};

// Vérification du type des paramètres
if (typeof config.parametres === "object" && config.parametres !== null) {
  const params = config.parametres as Record<string, unknown>;
  console.log(`Thème: ${params.theme}`);
  console.log(`Langue: ${params.lang}`);
}

// Fonction qui accepte unknown
function logger(valeur: unknown): void {
  if (typeof valeur === "string") {
    console.log(`String: ${valeur}`);
  } else if (typeof valeur === "number") {
    console.log(`Number: ${valeur}`);
  } else if (typeof valeur === "boolean") {
    console.log(`Boolean: ${valeur}`);
  } else if (valeur === null) {
    console.log("Null");
  } else if (typeof valeur === "object") {
    console.log("Object:", valeur);
  } else {
    console.log(`Type inconnu: ${typeof valeur}`);
  }
}

// Test de la fonction logger
logger("hello");
logger(42);
logger(true);
logger(null);
logger({ nom: "test" });
logger([1, 2, 3]);

// Conversion depuis any vers unknown (plus sûr)
let donneesAny: any = "texte";
let donneesUnknown: unknown = donneesAny; // Conversion sûre

// Conversion depuis unknown vers un type spécifique (nécessite vérification)
if (typeof donneesUnknown === "string") {
  let texte: string = donneesUnknown; // OK après vérification
  console.log(`Texte converti: ${texte}`);
} 