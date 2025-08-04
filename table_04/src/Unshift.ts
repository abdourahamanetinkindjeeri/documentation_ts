/**
 * Utilisation de la méthode unshift sur les tableaux.
 *
 * @remarks
 * unshift ajoute un ou plusieurs éléments au début du tableau et retourne la nouvelle longueur.
 *
 * @example
 * ```typescript
 * let nouvelleLongueur = tableau.unshift(element);
 * ```
 *
 * @summary
 * Pourquoi : Pour ajouter des éléments au début d'un tableau.
 * Résout : Permet d'insérer des éléments en position 0.
 * Quand l'utiliser : Quand vous devez ajouter des éléments au début d'un tableau.
 */

// Tableau initial
let valeursUnshift: number[] = [3, 4, 5];

// Ajout d'un élément au début
let nouvelleLongueur1: number = valeursUnshift.unshift(2);
console.log(`Nouvelle longueur: ${nouvelleLongueur1}`); // 4
console.log(`Tableau après unshift(2): ${valeursUnshift}`); // [2, 3, 4, 5]

// Ajout de plusieurs éléments au début
let nouvelleLongueur2: number = valeursUnshift.unshift(0, 1);
console.log(`Nouvelle longueur: ${nouvelleLongueur2}`); // 6
console.log(`Tableau après unshift(0, 1): ${valeursUnshift}`); // [0, 1, 2, 3, 4, 5]

// Tableau de chaînes
let legumes: string[] = ["banane", "orange"];

// Ajout d'un fruit au début
let nouvelleLongueurLegumes: number = legumes.unshift("pomme");
console.log(`Nouvelle longueur legumes: ${nouvelleLongueurLegumes}`); // 3
console.log(`Legumes après unshift: ${legumes}`); // ["pomme", "banane", "orange"]

// Ajout de plusieurs fruits
legumes.unshift("kiwi", "ananas");
console.log(`Legumes après ajout multiple: ${legumes}`); // ["kiwi", "ananas", "pomme", "banane", "orange"]

// Tableau d'objets
interface UtilisateurUnshift {
  id: number;
  nom: string;
}

let utilisateursUnshift: UtilisateurUnshift[] = [
  { id: 2, nom: "Marie" },
  { id: 3, nom: "Pierre" }
];

// Ajout d'un utilisateur au début
let nouvelleLongueurUsers: number = utilisateursUnshift.unshift({ id: 1, nom: "Jean" });
console.log(`Nouvelle longueur utilisateurs: ${nouvelleLongueurUsers}`); // 3
console.log("Utilisateurs après unshift:");
utilisateursUnshift.forEach((user, index) => {
  console.log(`${index}: ${user.nom} (ID: ${user.id})`);
});

// Fonction utilitaire pour ajouter au début
function ajouterAuDebut<T>(tableau: T[], ...elements: T[]): number {
  return tableau.unshift(...elements);
}

// Utilisation de la fonction utilitaire
let couleurs: string[] = ["rouge", "vert"];
let nouvelleLongueurCouleurs: number = ajouterAuDebut(couleurs, "bleu", "jaune");
console.log(`Nouvelle longueur couleurs: ${nouvelleLongueurCouleurs}`); // 4
console.log(`Couleurs: ${couleurs}`); // ["bleu", "jaune", "rouge", "vert"] 