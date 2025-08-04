/**
 * Utilisation de la méthode join sur les tableaux.
 *
 * @remarks
 * join crée une chaîne de caractères en joignant tous les éléments du tableau.
 *
 * @example
 * ```typescript
 * let chaine = tableau.join(separateur);
 * ```
 *
 * @summary
 * Pourquoi : Pour convertir un tableau en chaîne de caractères avec un séparateur.
 * Résout : Permet de créer des chaînes formatées à partir de tableaux.
 * Quand l'utiliser : Quand vous devez afficher ou sauvegarder un tableau sous forme de texte.
 */

// Tableau de chaînes
let mots: string[] = ["bonjour", "le", "monde", "typescript"];

// Joindre avec espace
let phrase: string = mots.join(" ");
console.log(`Phrase: "${phrase}"`); // "bonjour le monde typescript"

// Joindre avec virgule
let liste: string = mots.join(", ");
console.log(`Liste: "${liste}"`); // "bonjour, le, monde, typescript"

// Joindre sans séparateur
let motUnique: string = mots.join("");
console.log(`Mot unique: "${motUnique}"`); // "bonjourlemondetypescript"

// Joindre avec tiret
let chemin: string = mots.join("-");
console.log(`Chemin: "${chemin}"`); // "bonjour-le-monde-typescript"

// Tableau de nombres
let nombres: number[] = [1, 2, 3, 4, 5];

// Joindre des nombres
let nombresChaine: string = nombres.join("");
console.log(`Nombres: "${nombresChaine}"`); // "12345"

// Joindre avec séparateur
let nombresListe: string = nombres.join(" + ");
console.log(`Nombres avec +: "${nombresListe}"`); // "1 + 2 + 3 + 4 + 5"

// Tableau mixte
let elementsMixtes: (string | number)[] = ["ID", 1, "Nom", "Jean", "Age", 25];

// Joindre des éléments mixtes
let chaineMixte: string = elementsMixtes.join(": ");
console.log(`Chaîne mixte: "${chaineMixte}"`); // "ID: 1: Nom: Jean: Age: 25"

// Tableau d'objets
interface Utilisateur {
  id: number;
  nom: string;
  age: number;
}

let utilisateurs: Utilisateur[] = [
  { id: 1, nom: "Jean", age: 25 },
  { id: 2, nom: "Marie", age: 30 },
  { id: 3, nom: "Pierre", age: 35 }
];

// Joindre des propriétés d'objets
let nomsUtilisateurs: string = utilisateurs.map(u => u.nom).join(", ");
console.log(`Noms utilisateurs: "${nomsUtilisateurs}"`); // "Jean, Marie, Pierre"

// Joindre avec formatage personnalisé
let utilisateursFormates: string = utilisateurs
  .map(u => `${u.nom} (${u.age} ans)`)
  .join(" | ");
console.log(`Utilisateurs formatés: "${utilisateursFormates}"`); // "Jean (25 ans) | Marie (30 ans) | Pierre (35 ans)"

// Fonction utilitaire pour joindre avec condition
function joindreAvecCondition<T>(
  tableau: T[],
  separateur: string,
  condition: (element: T) => boolean
): string {
  return tableau
    .filter(condition)
    .join(separateur);
}

// Utilisation de la fonction avec condition
let nombresPairs: string = joindreAvecCondition(nombres, " + ", n => n % 2 === 0);
console.log(`Nombres pairs: "${nombresPairs}"`); // "2 + 4"

// Fonction utilitaire pour créer une liste HTML
function creerListeHTML<T>(tableau: T[], separateur: string = ""): string {
  const elements = tableau.map(element => `<li>${element}</li>`).join(separateur);
  return `<ul>${elements}</ul>`;
}

// Utilisation de la fonction de liste HTML
let listeHTML: string = creerListeHTML(mots);
console.log("\nListe HTML:");
console.log(listeHTML);

// Fonction utilitaire pour créer un CSV
function creerCSV<T extends Record<string, any>>(
  tableau: T[],
  colonnes: (keyof T)[]
): string {
  const enTetes = colonnes.join(",");
  const lignes = tableau.map(element => 
    colonnes.map(colonne => element[colonne]).join(",")
  ).join("\n");
  return `${enTetes}\n${lignes}`;
}

// Utilisation de la fonction CSV
let csvUtilisateurs: string = creerCSV(utilisateurs, ["id", "nom", "age"]);
console.log("\nCSV des utilisateurs:");
console.log(csvUtilisateurs);

// Fonction utilitaire pour joindre avec index
function joindreAvecIndex<T>(tableau: T[], separateur: string): string {
  return tableau
    .map((element, index) => `${index + 1}. ${element}`)
    .join(separateur);
}

// Utilisation de la fonction avec index
let motsNumerotes: string = joindreAvecIndex(mots, "\n");
console.log("\nMots numérotés:");
console.log(motsNumerotes);

// Fonction utilitaire pour créer une chaîne de caractères avec formatage
function formaterChaine(
  tableau: string[],
  separateur: string,
  prefix: string = "",
  suffix: string = ""
): string {
  return prefix + tableau.join(separateur) + suffix;
}

// Utilisation de la fonction de formatage
let chaineFormatee: string = formaterChaine(mots, " | ", "[", "]");
console.log(`\nChaîne formatée: "${chaineFormatee}"`); // "[bonjour | le | monde | typescript]"

// Fonction utilitaire pour joindre avec transformation
function joindreAvecTransformation<T, R>(
  tableau: T[],
  separateur: string,
  transformation: (element: T) => R
): string {
  return tableau
    .map(transformation)
    .join(separateur);
}

// Utilisation de la fonction avec transformation
let motsMajuscules: string = joindreAvecTransformation(mots, " ", mot => mot.toUpperCase());
console.log(`\nMots en majuscules: "${motsMajuscules}"`); // "BONJOUR LE MONDE TYPESCRIPT"

// Fonction utilitaire pour créer une chaîne avec validation
function joindreAvecValidation<T>(
  tableau: T[],
  separateur: string,
  validateur: (element: T) => boolean
): string {
  return tableau
    .filter(validateur)
    .join(separateur);
}

// Utilisation de la fonction avec validation
let motsLongs: string = joindreAvecValidation(mots, " ", mot => mot.length > 3);
console.log(`\nMots longs: "${motsLongs}"`); // "bonjour monde typescript" 