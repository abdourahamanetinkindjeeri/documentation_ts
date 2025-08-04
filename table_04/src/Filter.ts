/**
 * Utilisation de la méthode filter sur les tableaux.
 *
 * @remarks
 * filter crée un nouveau tableau avec les éléments qui passent le test de la fonction.
 *
 * @example
 * ```typescript
 * let nombresPairs = nombres.filter(n => n % 2 === 0);
 * ```
 *
 * @summary
 * Pourquoi : Pour filtrer les éléments d'un tableau selon un critère.
 * Résout : Permet de créer un sous-ensemble d'éléments qui respectent une condition.
 * Quand l'utiliser : Quand vous devez sélectionner des éléments selon un critère.
 */

// Tableau de nombres
let tabNombres: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// Filtrer les nombres pairs
let resultatPairs: number[] = tabNombres.filter((nombre) => nombre % 2 === 0);
console.log(`Nombres pairs: ${resultatPairs}`);

// Filtrer les nombres supérieurs à 5
let resultatSup5: number[] = tabNombres.filter((nombre) => nombre > 5);
console.log(`Nombres > 5: ${resultatSup5}`);

// Filtrer les nombres entre 3 et 7
let resultatEntre3Et7: number[] = tabNombres.filter(
  (nombre) => nombre >= 3 && nombre <= 7
);
console.log(`Nombres entre 3 et 7: ${resultatEntre3Et7}`);

// Tableau de chaînes
let tabMots: string[] = [
  "bonjour",
  "le",
  "monde",
  "typescript",
  "javascript",
  "python",
];

// Filtrer les mots de plus de 5 caractères
let resultatMotsLongs: string[] = tabMots.filter((mot) => mot.length > 5);
console.log(`Mots de plus de 5 caractères: ${resultatMotsLongs}`);

// Filtrer les mots qui commencent par 'j'
let resultatMotsJ: string[] = tabMots.filter((mot) => mot.startsWith("j"));
console.log(`Mots commençant par 'j': ${resultatMotsJ}`);

// Tableau d'objets
interface Utilisateur {
  id: number;
  nom: string;
  age: number;
  ville: string;
  actif: boolean;
}

let tabUtilisateurs: Utilisateur[] = [
  { id: 1, nom: "Jean", age: 25, ville: "Paris", actif: true },
  { id: 2, nom: "Marie", age: 30, ville: "Lyon", actif: false },
  { id: 3, nom: "Pierre", age: 35, ville: "Marseille", actif: true },
  { id: 4, nom: "Sophie", age: 28, ville: "Toulouse", actif: true },
  { id: 5, nom: "Paul", age: 22, ville: "Paris", actif: false },
];

// Filtrer les utilisateurs actifs
let resultatUtilisateursActifs: Utilisateur[] = tabUtilisateurs.filter(
  (util) => util.actif
);
console.log("\nUtilisateurs actifs:");
resultatUtilisateursActifs.forEach((util) =>
  console.log(`- ${util.nom} (${util.age} ans, ${util.ville})`)
);

// Filtrer les utilisateurs de Paris
let resultatUtilisateursParis: Utilisateur[] = tabUtilisateurs.filter(
  (util) => util.ville === "Paris"
);
console.log("\nUtilisateurs de Paris:");
resultatUtilisateursParis.forEach((util) =>
  console.log(`- ${util.nom} (${util.age} ans)`)
);

// Filtrer les utilisateurs majeurs
let resultatUtilisateursMajeurs: Utilisateur[] = tabUtilisateurs.filter(
  (util) => util.age >= 18
);
console.log("\nUtilisateurs majeurs:");
resultatUtilisateursMajeurs.forEach((util) =>
  console.log(`- ${util.nom} (${util.age} ans)`)
);

// Filtrer avec plusieurs critères
let resultatUtilisateursActifsMajeurs: Utilisateur[] = tabUtilisateurs.filter(
  (util) => util.actif && util.age >= 18
);
console.log("\nUtilisateurs actifs et majeurs:");
resultatUtilisateursActifsMajeurs.forEach((util) =>
  console.log(`- ${util.nom} (${util.age} ans, ${util.ville})`)
);

// Fonction utilitaire de filtrage
function filtrerPar<T>(tableau: T[], propriete: keyof T, valeur: any): T[] {
  return tableau.filter((element) => element[propriete] === valeur);
}

function filtrerParCondition<T>(
  tableau: T[],
  condition: (element: T) => boolean
): T[] {
  return tableau.filter(condition);
}

// Utilisation des fonctions utilitaires
let resultatUtilisateursLyon = filtrerPar(tabUtilisateurs, "ville", "Lyon");
console.log("\nUtilisateurs de Lyon (utilitaire):");
resultatUtilisateursLyon.forEach((util) => console.log(`- ${util.nom}`));

let resultatUtilisateursJeunes = filtrerParCondition(
  tabUtilisateurs,
  (util) => util.age < 30
);
console.log("\nUtilisateurs jeunes (utilitaire):");
resultatUtilisateursJeunes.forEach((util) =>
  console.log(`- ${util.nom} (${util.age} ans)`)
);
