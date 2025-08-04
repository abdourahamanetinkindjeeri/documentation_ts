/**
 * Utilisation de la méthode reduce sur les tableaux.
 *
 * @remarks
 * reduce réduit un tableau à une seule valeur en appliquant une fonction d'accumulation.
 *
 * @example
 * ```typescript
 * let somme = nombres.reduce((acc, val) => acc + val, 0);
 * ```
 *
 * @summary
 * Pourquoi : Pour transformer un tableau en une seule valeur selon une logique personnalisée.
 * Résout : Permet d'agréger des données de manière flexible et puissante.
 * Quand l'utiliser : Quand vous devez combiner tous les éléments d'un tableau en une seule valeur.
 */

// Tableau de nombres
let nombres: number[] = [1, 2, 3, 4, 5];

// Somme simple
let somme: number = nombres.reduce((acc, val) => acc + val, 0);
console.log(`Somme: ${somme}`); // 15

// Produit
let produit: number = nombres.reduce((acc, val) => acc * val, 1);
console.log(`Produit: ${produit}`); // 120

// Maximum
let maximum: number = nombres.reduce((acc, val) => Math.max(acc, val), nombres[0]);
console.log(`Maximum: ${maximum}`); // 5

// Minimum
let minimum: number = nombres.reduce((acc, val) => Math.min(acc, val), nombres[0]);
console.log(`Minimum: ${minimum}`); // 1

// Moyenne
let moyenne: number = nombres.reduce((acc, val) => acc + val, 0) / nombres.length;
console.log(`Moyenne: ${moyenne}`); // 3

// Tableau de chaînes
let mots: string[] = ["bonjour", "le", "monde", "typescript"];

// Concaténation
let phrase: string = mots.reduce((acc, mot) => acc + " " + mot, "");
console.log(`Phrase: ${phrase}`); // " bonjour le monde typescript"

// Longueur totale
let longueurTotale: number = mots.reduce((acc, mot) => acc + mot.length, 0);
console.log(`Longueur totale: ${longueurTotale}`); // 25

// Tableau d'objets
interface Utilisateur {
  id: number;
  nom: string;
  age: number;
  ville: string;
}

let utilisateurs: Utilisateur[] = [
  { id: 1, nom: "Jean", age: 25, ville: "Paris" },
  { id: 2, nom: "Marie", age: 30, ville: "Lyon" },
  { id: 3, nom: "Pierre", age: 35, ville: "Marseille" },
  { id: 4, nom: "Sophie", age: 28, ville: "Paris" }
];

// Grouper par ville
let utilisateursParVille = utilisateurs.reduce((acc, user) => {
  if (!acc[user.ville]) {
    acc[user.ville] = [];
  }
  acc[user.ville].push(user);
  return acc;
}, {} as Record<string, Utilisateur[]>);

console.log("\nUtilisateurs par ville:");
console.log(utilisateursParVille);

// Calculer l'âge moyen
let ageMoyen = utilisateurs.reduce((acc, user) => acc + user.age, 0) / utilisateurs.length;
console.log(`\nÂge moyen: ${ageMoyen}`);

// Créer un objet avec les noms comme clés
let nomsUtilisateurs = utilisateurs.reduce((acc, user) => {
  acc[user.nom] = user.age;
  return acc;
}, {} as Record<string, number>);

console.log("Noms et âges:", nomsUtilisateurs);

// Fonction utilitaire pour compter les occurrences
function compterOccurrences<T>(tableau: T[]): Record<string, number> {
  return tableau.reduce((acc, element) => {
    const key = String(element);
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
}

// Utilisation de la fonction de comptage
let nombresAvecDoublons = [1, 2, 2, 3, 3, 3, 4, 4, 4, 4];
let occurrences = compterOccurrences(nombresAvecDoublons);
console.log("\nOccurrences:", occurrences);

// Fonction utilitaire pour filtrer et transformer
function filtrerEtTransformer<T, R>(
  tableau: T[],
  filtre: (element: T) => boolean,
  transformation: (element: T) => R
): R[] {
  return tableau.reduce((acc, element) => {
    if (filtre(element)) {
      acc.push(transformation(element));
    }
    return acc;
  }, [] as R[]);
}

// Utilisation de la fonction de filtrage et transformation
let utilisateursFiltres = filtrerEtTransformer(
  utilisateurs,
  user => user.age > 25,
  user => user.nom.toUpperCase()
);
console.log("\nNoms des utilisateurs de plus de 25 ans:", utilisateursFiltres);

// Fonction utilitaire pour créer un index
function creerIndex<T, K extends keyof T>(
  tableau: T[],
  propriete: K
): Record<string, T> {
  return tableau.reduce((acc, element) => {
    const key = String(element[propriete]);
    acc[key] = element;
    return acc;
  }, {} as Record<string, T>);
}

// Utilisation de la fonction d'indexation
let indexParId = creerIndex(utilisateurs, 'id');
console.log("\nIndex par ID:", indexParId);

// Fonction utilitaire pour aplatir un tableau
function aplatir<T>(tableau: T[][]): T[] {
  return tableau.reduce((acc, sousTableau) => {
    return acc.concat(sousTableau);
  }, [] as T[]);
}

// Utilisation de la fonction d'aplatissement
let tableaux = [[1, 2], [3, 4], [5, 6]];
let tableauAplati = aplatir(tableaux);
console.log("\nTableau aplati:", tableauAplati);

// Fonction utilitaire pour créer des statistiques
function calculerStatistiques(nombres: number[]): {
  somme: number;
  moyenne: number;
  min: number;
  max: number;
  nombreElements: number;
} {
  return nombres.reduce((stats, nombre) => {
    stats.somme += nombre;
    stats.moyenne = stats.somme / (stats.nombreElements + 1);
    stats.min = Math.min(stats.min, nombre);
    stats.max = Math.max(stats.max, nombre);
    stats.nombreElements += 1;
    return stats;
  }, {
    somme: 0,
    moyenne: 0,
    min: nombres[0] || 0,
    max: nombres[0] || 0,
    nombreElements: 0
  });
}

// Utilisation de la fonction de statistiques
let stats = calculerStatistiques([10, 20, 30, 40, 50]);
console.log("\nStatistiques:", stats); 