/**
 * Utilisation des types d'objets anonymes en TypeScript.
 *
 * @remarks
 * Les types d'objets anonymes permettent de définir la structure d'un objet sans créer d'interface.
 *
 * @example
 * ```typescript
 * let utilisateur: { nom: string; age: number } = { nom: "Jean", age: 30 };
 * ```
 *
 * @summary
 * Pourquoi : Pour typer des objets de manière rapide sans créer d'interfaces séparées.
 * Résout : Permet de définir des types d'objets inline pour des cas simples.
 * Quand l'utiliser : Pour des objets simples ou des cas d'usage ponctuels.
 */

// Type d'objet anonyme simple
let utilisateur: { nom: string; age: number } = {
  nom: "Jean",
  age: 30
};

// Type d'objet anonyme avec propriétés optionnelles
let configuration: { 
  nom: string; 
  port?: number; 
  debug?: boolean 
} = {
  nom: "MonApp",
  port: 3000
};

// Type d'objet anonyme avec propriétés en lecture seule
let point: { 
  readonly x: number; 
  readonly y: number 
} = {
  x: 10,
  y: 20
};

// Type d'objet anonyme avec méthodes
let calculatrice: {
  additionner: (a: number, b: number) => number;
  multiplier: (a: number, b: number) => number;
} = {
  additionner: (a: number, b: number) => a + b,
  multiplier: (a: number, b: number) => a * b
};

// Type d'objet anonyme avec union de types
let donnees: { 
  id: number; 
  contenu: string | number | boolean 
} = {
  id: 1,
  contenu: "texte"
};

// Type d'objet anonyme avec index signature
let dictionnaire: { 
  [key: string]: number 
} = {
  pomme: 5,
  banane: 3,
  orange: 2
};

// Type d'objet anonyme avec intersection
let utilisateurComplet: { 
  nom: string; 
  age: number 
} & { 
  email: string; 
  actif: boolean 
} = {
  nom: "Marie",
  age: 25,
  email: "marie@example.com",
  actif: true
};

// Fonction avec type d'objet anonyme en paramètre
function afficherUtilisateur(user: { nom: string; age: number; ville?: string }): void {
  console.log(`Nom: ${user.nom}, Âge: ${user.age}`);
  if (user.ville) {
    console.log(`Ville: ${user.ville}`);
  }
}

// Fonction qui retourne un type d'objet anonyme
function creerPoint(x: number, y: number): { x: number; y: number } {
  return { x, y };
}

// Type d'objet anonyme avec génériques
function creerPaire<T, U>(premier: T, second: U): { premier: T; second: U } {
  return { premier, second };
}

// Utilisation des types d'objets anonymes
console.log("=== TYPES D'OBJETS ANONYMES ===");

console.log("Utilisateur:", utilisateur);
console.log("Configuration:", configuration);
console.log("Point:", point);
console.log("Calculatrice - Addition:", calculatrice.additionner(5, 3));
console.log("Calculatrice - Multiplication:", calculatrice.multiplier(4, 6));

console.log("\nDonnées:", donnees);
console.log("Dictionnaire:", dictionnaire);
console.log("Utilisateur complet:", utilisateurComplet);

console.log("\nTest de fonction avec type anonyme:");
afficherUtilisateur({ nom: "Pierre", age: 35, ville: "Paris" });
afficherUtilisateur({ nom: "Sophie", age: 28 });

console.log("\nTest de fonction qui retourne un type anonyme:");
let nouveauPoint = creerPoint(15, 25);
console.log("Nouveau point:", nouveauPoint);

console.log("\nTest de fonction générique avec type anonyme:");
let paire = creerPaire("hello", 42);
console.log("Paire:", paire);

// Type d'objet anonyme avec des types complexes
let apiResponse: {
  success: boolean;
  data?: { id: number; nom: string };
  error?: string;
} = {
  success: true,
  data: { id: 1, nom: "Test" }
};

console.log("\nRéponse API:", apiResponse);

// Type d'objet anonyme avec des tableaux
let collection: {
  nom: string;
  items: { id: number; nom: string }[];
} = {
  nom: "Ma Collection",
  items: [
    { id: 1, nom: "Item 1" },
    { id: 2, nom: "Item 2" }
  ]
};

console.log("Collection:", collection); 