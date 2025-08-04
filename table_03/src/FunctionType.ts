/**
 * Utilisation du type FUNCTION en TypeScript.
 *
 * @remarks
 * Le type Function représente les fonctions en TypeScript avec différentes signatures.
 *
 * @example
 * ```typescript
 * let maFonction: Function = (x: number) => x * 2;
 * ```
 *
 * @summary
 * Pourquoi : Pour typer les fonctions de manière générique ou spécifique.
 * Résout : Permet de définir des types de fonctions avec des signatures précises.
 * Quand l'utiliser : Pour typer les paramètres de fonction ou les variables de fonction.
 */

// Type Function générique
let fonctionGenerique: Function = (x: number) => x * 2;

// Types de fonction avec signatures spécifiques
type FonctionString = (str: string) => string;
type FonctionNumber = (num: number) => number;
type FonctionCallback = (callback: () => void) => void;

// Fonctions typées
let fonctionString: FonctionString = (str: string) => str.toUpperCase();
let fonctionNumber: FonctionNumber = (num: number) => num * 2;
let fonctionCallback: FonctionCallback = (callback: () => void) => {
  console.log("Exécution du callback");
  callback();
};

// Interface pour les fonctions
interface FonctionUtilisateur {
  (nom: string, age: number): string;
  description?: string;
}

// Implémentation d'une fonction avec interface
let fonctionUtilisateur: FonctionUtilisateur = (nom: string, age: number): string => {
  return `${nom} a ${age} ans`;
};
fonctionUtilisateur.description = "Fonction pour afficher les informations utilisateur";

// Fonction avec paramètres optionnels
type FonctionAvecOptions = (nom: string, age?: number, ville?: string) => string;

let fonctionOptions: FonctionAvecOptions = (nom: string, age?: number, ville?: string): string => {
  let resultat = `Nom: ${nom}`;
  if (age) resultat += `, Âge: ${age}`;
  if (ville) resultat += `, Ville: ${ville}`;
  return resultat;
};

// Fonction avec paramètres de reste
type FonctionReste = (...args: number[]) => number;

let somme: FonctionReste = (...args: number[]): number => {
  return args.reduce((acc, val) => acc + val, 0);
};

// Fonction générique
type FonctionGenerique<T> = (arg: T) => T;

let identite: FonctionGenerique<string> = (arg: string): string => arg;
let identiteNumber: FonctionGenerique<number> = (arg: number): number => arg;

// Fonction avec union de types
type FonctionUnion = (arg: string | number) => string;

let fonctionUnion: FonctionUnion = (arg: string | number): string => {
  return typeof arg === "string" ? arg.toUpperCase() : arg.toString();
};

// Utilisation des fonctions
console.log("=== TYPES DE FONCTIONS ===");

console.log(`Fonction générique: ${fonctionGenerique(5)}`);
console.log(`Fonction string: ${fonctionString("hello")}`);
console.log(`Fonction number: ${fonctionNumber(10)}`);

fonctionCallback(() => {
  console.log("Callback exécuté !");
});

console.log(`Fonction utilisateur: ${fonctionUtilisateur("Jean", 30)}`);
console.log(`Description: ${fonctionUtilisateur.description}`);

console.log(`Fonction avec options: ${fonctionOptions("Marie", 25, "Paris")}`);
console.log(`Fonction avec options partielles: ${fonctionOptions("Pierre", 35)}`);

console.log(`Somme avec reste: ${somme(1, 2, 3, 4, 5)}`);

console.log(`Identité string: ${identite("test")}`);
console.log(`Identité number: ${identiteNumber(42)}`);

console.log(`Fonction union (string): ${fonctionUnion("hello")}`);
console.log(`Fonction union (number): ${fonctionUnion(123)}`);

// Fonction comme propriété d'objet
interface ObjetAvecFonction {
  nom: string;
  calculer: (x: number, y: number) => number;
}

let objet: ObjetAvecFonction = {
  nom: "Calculatrice",
  calculer: (x: number, y: number): number => x + y
};

console.log(`Objet avec fonction: ${objet.nom} - ${objet.calculer(5, 3)}`); 