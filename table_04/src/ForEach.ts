/**
 * Utilisation de la méthode forEach sur les tableaux.
 *
 * @remarks
 * forEach exécute une fonction pour chaque élément du tableau.
 *
 * @example
 * ```typescript
 * tableau.forEach(element => {
 *   console.log(element);
 * });
 * ```
 *
 * @summary
 * Pourquoi : Pour itérer sur tous les éléments d'un tableau.
 * Résout : Permet d'exécuter une action sur chaque élément.
 * Quand l'utiliser : Quand vous devez traiter chaque élément d'un tableau.
 */

// Tableau de nombres
let valeursForEach: number[] = [1, 2, 3, 4, 5];

// Itération simple
console.log("Nombres:");
valeursForEach.forEach((nombre, index) => {
  console.log(`Index ${index}: ${nombre}`);
});

// Tableau d'objets
interface UtilisateurForEach {
  nom: string;
  age: number;
  ville: string;
}

let utilisateursForEach: UtilisateurForEach[] = [
  { nom: "Jean", age: 25, ville: "Paris" },
  { nom: "Marie", age: 30, ville: "Lyon" },
  { nom: "Pierre", age: 35, ville: "Marseille" }
];

// Itération sur les objets
console.log("\nUtilisateurs:");
utilisateursForEach.forEach((utilisateur, index) => {
  console.log(`${index + 1}. ${utilisateur.nom} (${utilisateur.age} ans) - ${utilisateur.ville}`);
});

// Modification d'un tableau externe
let nombresCarres: number[] = [];
valeursForEach.forEach(nombre => {
  nombresCarres.push(nombre * nombre);
});

console.log(`\nNombres au carré: ${nombresCarres}`);

// Tableau de chaînes
let termesForEach: string[] = ["bonjour", "le", "monde", "typescript"];

// Transformation en majuscules
let termesMajuscules: string[] = [];
termesForEach.forEach(mot => {
  termesMajuscules.push(mot.toUpperCase());
});

console.log(`Mots en majuscules: ${termesMajuscules}`);

// Utilisation avec un objet this
let contexte = {
  prefix: "Utilisateur: ",
  afficher: function(utilisateur: UtilisateurForEach) {
    console.log(this.prefix + utilisateur.nom);
  }
};

console.log("\nAvec contexte:");
utilisateursForEach.forEach(contexte.afficher, contexte); 