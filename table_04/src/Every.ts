/**
 * Utilisation de la méthode every sur les tableaux.
 *
 * @remarks
 * every teste si tous les éléments du tableau passent le test de la fonction.
 *
 * @example
 * ```typescript
 * let tousPositifs = nombres.every(n => n > 0);
 * ```
 *
 * @summary
 * Pourquoi : Pour vérifier si tous les éléments respectent une condition.
 * Résout : Permet de valider une condition sur l'ensemble du tableau.
 * Quand l'utiliser : Quand vous devez vérifier une propriété sur tous les éléments.
 */

// Tableau de nombres
let valeursEvery: number[] = [1, 2, 3, 4, 5];
let valeursNegatives: number[] = [-1, -2, -3, -4, -5];
let valeursMixtes: number[] = [1, -2, 3, -4, 5];

// Vérification si tous les nombres sont positifs
let tousPositifs: boolean = valeursEvery.every(n => n > 0);
let tousNegatifs: boolean = valeursNegatives.every(n => n < 0);
let tousPositifsMixtes: boolean = valeursMixtes.every(n => n > 0);

console.log(`Tous positifs: ${tousPositifs}`); // true
console.log(`Tous négatifs: ${tousNegatifs}`); // true
console.log(`Tous positifs (mixtes): ${tousPositifsMixtes}`); // false

// Tableau d'objets
interface UtilisateurEvery {
  nom: string;
  age: number;
  actif: boolean;
}

let utilisateursEvery: UtilisateurEvery[] = [
  { nom: "Jean", age: 25, actif: true },
  { nom: "Marie", age: 30, actif: true },
  { nom: "Pierre", age: 35, actif: true }
];

// Vérification si tous les utilisateurs sont actifs
let tousActifs: boolean = utilisateursEvery.every(u => u.actif);
let tousMajeurs: boolean = utilisateursEvery.every(u => u.age >= 18);
let tousNomCourt: boolean = utilisateursEvery.every(u => u.nom.length <= 5);

console.log(`Tous actifs: ${tousActifs}`); // true
console.log(`Tous majeurs: ${tousMajeurs}`); // true
console.log(`Tous nom court: ${tousNomCourt}`); // false

// Tableau de chaînes
let termesEvery: string[] = ["bonjour", "le", "monde"];
let termesLongs: string[] = ["bonjour", "typescript", "programmation"];

// Vérification si tous les mots ont plus de 2 caractères
let tousLongs: boolean = termesEvery.every(m => m.length > 2);
let tousLongs2: boolean = termesLongs.every(m => m.length > 2);

console.log(`Tous longs (termes): ${tousLongs}`); // true
console.log(`Tous longs (termesLongs): ${tousLongs2}`); // true

// Fonction utilitaire pour vérifier un type
function tousDuMemeType<T>(tableau: T[], typeVerificateur: (element: T) => boolean): boolean {
  return tableau.every(typeVerificateur);
}

// Utilisation de la fonction utilitaire
let tousNombres: boolean = tousDuMemeType(valeursEvery, n => typeof n === 'number');
let tousString: boolean = tousDuMemeType(termesEvery, m => typeof m === 'string');

console.log(`Tous nombres: ${tousNombres}`); // true
console.log(`Tous string: ${tousString}`); // true 