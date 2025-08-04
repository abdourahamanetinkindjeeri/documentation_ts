/**
 * Utilisation de la méthode find sur les tableaux.
 *
 * @remarks
 * find retourne le premier élément qui satisfait la condition de test.
 *
 * @example
 * ```typescript
 * let element = tableau.find(element => condition);
 * ```
 *
 * @summary
 * Pourquoi : Pour trouver le premier élément qui correspond à un critère.
 * Résout : Permet de rechercher un élément spécifique dans un tableau.
 * Quand l'utiliser : Quand vous devez trouver un élément unique selon un critère.
 */

// Tableau de nombres
let nombre: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// Trouver le premier nombre pair
let premierPair: number | undefined = nombres.find(n => n % 2 === 0);
console.log(`Premier nombre pair: ${premierPair}`); // 2

// Trouver le premier nombre supérieur à 5
let premierSuperieur5: number | undefined = nombres.find(n => n > 5);
console.log(`Premier nombre > 5: ${premierSuperieur5}`); // 6

// Trouver le premier nombre qui n'existe pas
let nombreInexistant: number | undefined = nombres.find(n => n > 20);
console.log(`Nombre > 20: ${nombreInexistant}`); // undefined

// Tableau de chaînes
let mot: string[] = ["bonjour", "le", "monde", "typescript", "javascript"];

// Trouver le premier mot de plus de 5 caractères
let motLong: string | undefined = mots.find(mot => mot.length > 5);
console.log(`Premier mot long: ${motLong}`); // "bonjour"

// Trouver le premier mot qui commence par 'j'
let motCommencantParJ: string | undefined = mots.find(mot => mot.startsWith('j'));
console.log(`Mot commençant par 'j': ${motCommencantParJ}`); // "javascript"

// Tableau d'objets
interface Utilisateur {
  id: number;
  nom: string;
  age: number;
  ville: string;
  actif: boolean;
}

let users : Utilisateur[] = [
  { id: 1, nom: "Jean", age: 25, ville: "Paris", actif: true },
  { id: 2, nom: "Marie", age: 30, ville: "Lyon", actif: false },
  { id: 3, nom: "Pierre", age: 35, ville: "Marseille", actif: true },
  { id: 4, nom: "Sophie", age: 28, ville: "Toulouse", actif: true },
  { id: 5, nom: "Paul", age: 22, ville: "Paris", actif: false }
];

// Trouver le premier utilisateur actif
let utilisateurActif: Utilisateur | undefined = utilisateurs.find(u => u.actif);
console.log("\nPremier utilisateur actif:", utilisateurActif);

// Trouver le premier utilisateur de Paris
let utilisateurParis: Utilisateur | undefined = utilisateurs.find(u => u.ville === "Paris");
console.log("Premier utilisateur de Paris:", utilisateurParis);

// Trouver le premier utilisateur majeur
let utilisateurMajeur: Utilisateur | undefined = utilisateurs.find(u => u.age >= 18);
console.log("Premier utilisateur majeur:", utilisateurMajeur);

// Trouver avec plusieurs critères
let utilisateurActifEtMajeur: Utilisateur | undefined = utilisateurs.find(u => 
  u.actif && u.age >= 30
);
console.log("Premier utilisateur actif et majeur:", utilisateurActifEtMajeur);

// Fonction utilitaire pour trouver par propriété
function trouverParPropriete<T>(
  tableau: T[], 
  propriete: keyof T, 
  valeur: any
): T | undefined {
  return tableau.find(element => element[propriete] === valeur);
}

// Utilisation de la fonction utilitaire
let utilisateurParId = trouverParPropriete(utilisateurs, 'id', 3);
console.log("\nUtilisateur avec ID 3:", utilisateurParId);

let utilisateurParNom = trouverParPropriete(utilisateurs, 'nom', 'Marie');
console.log("Utilisateur avec nom 'Marie':", utilisateurParNom);

// Fonction utilitaire pour trouver avec condition personnalisée
function trouverAvecCondition<T>(
  tableau: T[], 
  condition: (element: T) => boolean
): T | undefined {
  return tableau.find(condition);
}

// Utilisation de la fonction avec condition
let utilisateurJeune = trouverAvecCondition(utilisateurs, u => u.age < 25);
console.log("Utilisateur jeune:", utilisateurJeune);

let utilisateurNomCourt = trouverAvecCondition(utilisateurs, u => u.nom.length <= 4);
console.log("Utilisateur avec nom court:", utilisateurNomCourt);

// Exemple avec index
let utilisateurAvecIndex = utilisateurs.find((u, index) => {
  console.log(`Vérification index ${index}: ${u.nom}`);
  return u.age > 30;
});
console.log("Utilisateur trouvé avec index:", utilisateurAvecIndex); 