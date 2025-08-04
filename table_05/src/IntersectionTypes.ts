/**
 * Utilisation des types d'intersection (Intersection Types) en TypeScript.
 *
 * @remarks
 * Les types d'intersection combinent plusieurs types en un seul avec toutes les propriétés.
 *
 * @example
 * ```typescript
 * type AEtB = A & B;
 * ```
 *
 * @summary
 * Pourquoi : Pour combiner plusieurs types en un seul type plus complet.
 * Résout : Permet de créer des types complexes en combinant des types existants.
 * Quand l'utiliser : Quand vous devez combiner les propriétés de plusieurs types.
 */

// Types de base
interface Identifiable {
  id: number;
}

interface Nommable {
  nom: string;
}

interface Localisable {
  adresse: string;
  ville: string;
}

interface Contactable {
  email: string;
  telephone: string;
}

// Types d'intersection
type UtilisateurIntersection = Identifiable & Nommable;
type UtilisateurCompletIntersection = Identifiable & Nommable & Localisable & Contactable;

// Interface avec propriétés optionnelles
interface AvecAgeIntersection {
  age?: number;
}

interface AvecRoleIntersection {
  role?: string;
}

// Type d'intersection avec propriétés optionnelles
type EmployeIntersection = Identifiable & Nommable & AvecAgeIntersection & AvecRoleIntersection;

// Utilisation des types d'intersection
let utilisateurSimpleIntersection: UtilisateurIntersection = {
  id: 1,
  nom: "Jean Dupont"
};

let utilisateurCompletIntersection: UtilisateurCompletIntersection = {
  id: 2,
  nom: "Marie Martin",
  adresse: "123 Rue de la Paix",
  ville: "Paris",
  email: "marie@example.com",
  telephone: "01 23 45 67 89"
};

let employeIntersection: EmployeIntersection = {
  id: 3,
  nom: "Pierre Durand",
  age: 30,
  role: "développeur"
};

// Fonction générique avec intersection
function afficherUtilisateurIntersection<T extends Identifiable & Nommable>(user: T): void {
  console.log(`ID: ${user.id}, Nom: ${user.nom}`);
}

// Fonction avec type d'intersection complexe
function afficherUtilisateurCompletIntersection(user: UtilisateurCompletIntersection): void {
  console.log(`ID: ${user.id}, Nom: ${user.nom}`);
  console.log(`Adresse: ${user.adresse}, ${user.ville}`);
  console.log(`Contact: ${user.email}, ${user.telephone}`);
}

// Type d'intersection avec des types primitifs
type NombreEtString = number & string; // Type never (impossible)
type NombreOuString = number | string; // Type union

// Type d'intersection avec des objets littéraux
type Point3D = { x: number; y: number } & { z: number };

let point3D: Point3D = { x: 10, y: 20, z: 30 };

console.log("Utilisateur simple:");
afficherUtilisateurIntersection(utilisateurSimpleIntersection);

console.log("\nUtilisateur complet:");
afficherUtilisateurCompletIntersection(utilisateurCompletIntersection);

console.log("\nEmployé:");
afficherUtilisateurIntersection(employeIntersection);
console.log(`Âge: ${employeIntersection.age}, Rôle: ${employeIntersection.role}`);

console.log(`\nPoint 3D: (${point3D.x}, ${point3D.y}, ${point3D.z})`);

// Type d'intersection avec des fonctions
type Callable = {
  (): string;
};

type IdentifiableCallable = Identifiable & Callable;

// Exemple d'utilisation
let objetCallable: IdentifiableCallable = {
  id: 4,
  [Symbol.toPrimitive]() {
    return `Objet ${this.id}`;
  }
} as IdentifiableCallable;

console.log(`\nObjet callable: ${objetCallable}`); 