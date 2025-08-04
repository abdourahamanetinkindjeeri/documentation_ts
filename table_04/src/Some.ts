/**
 * Utilisation de la méthode some sur les tableaux.
 *
 * @remarks
 * some teste si au moins un élément du tableau passe le test de la fonction.
 *
 * @example
 * ```typescript
 * let aDesPairs = nombres.some(n => n % 2 === 0);
 * ```
 *
 * @summary
 * Pourquoi : Pour vérifier si au moins un élément respecte une condition.
 * Résout : Permet de tester l'existence d'éléments qui satisfont un critère.
 * Quand l'utiliser : Quand vous devez vérifier si au moins un élément correspond à un critère.
 */

// Tableau de nombres
let nombres: number[] = [1, 3, 5, 7, 9, 2, 4, 6, 8, 10];

// Vérifier s'il y a des nombres pairs
let aDesPairs: boolean = nombres.some(n => n % 2 === 0);
console.log(`A des nombres pairs: ${aDesPairs}`); // true

// Vérifier s'il y a des nombres supérieurs à 10
let aDesGrands: boolean = nombres.some(n => n > 10);
console.log(`A des nombres > 10: ${aDesGrands}`); // false

// Vérifier s'il y a des nombres négatifs
let aDesNegatifs: boolean = nombres.some(n => n < 0);
console.log(`A des nombres négatifs: ${aDesNegatifs}`); // false

// Tableau de chaînes
let mots: string[] = ["bonjour", "le", "monde", "typescript", "javascript"];

// Vérifier s'il y a des mots de plus de 8 caractères
let aDesMotsLongs: boolean = mots.some(mot => mot.length > 8);
console.log(`A des mots longs: ${aDesMotsLongs}`); // true

// Vérifier s'il y a des mots qui commencent par 'j'
let aDesMotsJ: boolean = mots.some(mot => mot.startsWith('j'));
console.log(`A des mots commençant par 'j': ${aDesMotsJ}`); // true

// Vérifier s'il y a des mots qui contiennent 'script'
let aDesScript: boolean = mots.some(mot => mot.includes('script'));
console.log(`A des mots contenant 'script': ${aDesScript}`); // true

// Tableau d'objets
interface Utilisateur {
  id: number;
  nom: string;
  age: number;
  ville: string;
  actif: boolean;
}

let utilisateurs: Utilisateur[] = [
  { id: 1, nom: "Jean", age: 25, ville: "Paris", actif: true },
  { id: 2, nom: "Marie", age: 30, ville: "Lyon", actif: false },
  { id: 3, nom: "Pierre", age: 35, ville: "Marseille", actif: true },
  { id: 4, nom: "Sophie", age: 28, ville: "Toulouse", actif: true },
  { id: 5, nom: "Paul", age: 22, ville: "Paris", actif: false }
];

// Vérifier s'il y a des utilisateurs actifs
let aDesActifs: boolean = utilisateurs.some(u => u.actif);
console.log(`\nA des utilisateurs actifs: ${aDesActifs}`); // true

// Vérifier s'il y a des utilisateurs de Paris
let aDesParis: boolean = utilisateurs.some(u => u.ville === "Paris");
console.log(`A des utilisateurs de Paris: ${aDesParis}`); // true

// Vérifier s'il y a des utilisateurs majeurs
let aDesMajeurs: boolean = utilisateurs.some(u => u.age >= 18);
console.log(`A des utilisateurs majeurs: ${aDesMajeurs}`); // true

// Vérifier s'il y a des utilisateurs avec nom court
let aDesNomsCourts: boolean = utilisateurs.some(u => u.nom.length <= 4);
console.log(`A des utilisateurs avec nom court: ${aDesNomsCourts}`); // true

// Vérifier avec plusieurs critères
let aDesActifsEtMajeurs: boolean = utilisateurs.some(u => u.actif && u.age >= 30);
console.log(`A des utilisateurs actifs et majeurs: ${aDesActifsEtMajeurs}`); // true

// Fonction utilitaire pour vérifier l'existence
function existeElement<T>(tableau: T[], condition: (element: T) => boolean): boolean {
  return tableau.some(condition);
}

// Utilisation de la fonction utilitaire
let existeUtilisateurLyon = existeElement(utilisateurs, u => u.ville === "Lyon");
console.log(`\nExiste utilisateur de Lyon: ${existeUtilisateurLyon}`);

let existeUtilisateurJeune = existeElement(utilisateurs, u => u.age < 25);
console.log(`Existe utilisateur jeune: ${existeUtilisateurJeune}`);

// Fonction utilitaire pour vérifier l'existence avec index
function existeElementAvecIndex<T>(
  tableau: T[], 
  condition: (element: T, index: number) => boolean
): boolean {
  return tableau.some(condition);
}

// Utilisation de la fonction avec index
let existeElementIndex = existeElementAvecIndex(nombres, (n, index) => n === index);
console.log(`\nExiste élément égal à son index: ${existeElementIndex}`);

// Fonction utilitaire pour vérifier l'existence de propriété
function existeAvecPropriete<T, K extends keyof T>(
  tableau: T[],
  propriete: K,
  valeur: T[K]
): boolean {
  return tableau.some(element => element[propriete] === valeur);
}

// Utilisation de la fonction avec propriété
let existeAvecAge = existeAvecPropriete(utilisateurs, 'age', 30);
console.log(`Existe utilisateur avec âge 30: ${existeAvecAge}`);

let existeAvecVille = existeAvecPropriete(utilisateurs, 'ville', 'Marseille');
console.log(`Existe utilisateur de Marseille: ${existeAvecVille}`);

// Fonction utilitaire pour vérifier l'existence avec validation complexe
function existeAvecValidation<T>(
  tableau: T[],
  validations: ((element: T) => boolean)[]
): boolean {
  return tableau.some(element => 
    validations.every(validation => validation(element))
  );
}

// Utilisation de la fonction avec validation complexe
let existeUtilisateurValide = existeAvecValidation(utilisateurs, [
  u => u.actif,
  u => u.age >= 25,
  u => u.nom.length > 4
]);
console.log(`\nExiste utilisateur valide (actif, majeur, nom long): ${existeUtilisateurValide}`);

// Fonction utilitaire pour vérifier l'existence avec transformation
function existeAvecTransformation<T, R>(
  tableau: T[],
  transformation: (element: T) => R,
  condition: (transformed: R) => boolean
): boolean {
  return tableau.some(element => condition(transformation(element)));
}

// Utilisation de la fonction avec transformation
let existeNomLong = existeAvecTransformation(
  utilisateurs,
  u => u.nom,
  nom => nom.length > 6
);
console.log(`Existe utilisateur avec nom long: ${existeNomLong}`);

// Fonction utilitaire pour vérifier l'existence avec comparaison
function existeAvecComparaison<T>(
  tableau: T[],
  comparateur: (element: T) => any,
  valeur: any
): boolean {
  return tableau.some(element => comparateur(element) === valeur);
}

// Utilisation de la fonction avec comparaison
let existeAvecMemeAge = existeAvecComparaison(
  utilisateurs,
  u => u.age,
  30
);
console.log(`Existe utilisateur avec âge 30: ${existeAvecMemeAge}`);

// Test avec des tableaux vides
let tableauVide: number[] = [];
let existeDansVide = tableauVide.some(n => n > 0);
console.log(`\nExiste dans tableau vide: ${existeDansVide}`); // false 