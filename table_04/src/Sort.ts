/**
 * Utilisation de la méthode sort sur les tableaux.
 *
 * @remarks
 * sort trie les éléments d'un tableau selon un critère défini.
 *
 * @example
 * ```typescript
 * tableau.sort((a, b) => a - b);
 * ```
 *
 * @summary
 * Pourquoi : Pour trier les éléments d'un tableau dans un ordre spécifique.
 * Résout : Permet d'organiser les données selon différents critères.
 * Quand l'utiliser : Quand vous devez ordonner les éléments d'un tableau.
 */

// Tableau de nombres
let valeursSort: number[] = [3, 1, 4, 1, 5, 9, 2, 6];

// Tri numérique croissant
let valeursTriees: number[] = [...valeursSort].sort((a, b) => a - b);
console.log(`Nombres triés croissant: ${valeursTriees}`);

// Tri numérique décroissant
let valeursTrieesDec: number[] = [...valeursSort].sort((a, b) => b - a);
console.log(`Nombres triés décroissant: ${valeursTrieesDec}`);

// Tableau de chaînes
let fruitsSort: string[] = ["pomme", "banane", "ananas", "kiwi", "orange"];

// Tri alphabétique
let fruitsTries: string[] = [...fruitsSort].sort();
console.log(`Fruits triés alphabétique: ${fruitsTries}`);

// Tri alphabétique inverse
let fruitsTriesInverse: string[] = [...fruitsSort].sort((a, b) => b.localeCompare(a));
console.log(`Fruits triés inverse: ${fruitsTriesInverse}`);

// Tableau d'objets
interface UtilisateurSort {
  nom: string;
  age: number;
  ville: string;
}

let utilisateursSort: UtilisateurSort[] = [
  { nom: "Jean", age: 30, ville: "Paris" },
  { nom: "Marie", age: 25, ville: "Lyon" },
  { nom: "Pierre", age: 35, ville: "Marseille" },
  { nom: "Sophie", age: 28, ville: "Toulouse" }
];

// Tri par nom
let utilisateursParNom: UtilisateurSort[] = [...utilisateursSort].sort((a, b) => 
  a.nom.localeCompare(b.nom)
);
console.log("\nUtilisateurs triés par nom:");
utilisateursParNom.forEach(u => console.log(`- ${u.nom} (${u.age} ans)`));

// Tri par âge
let utilisateursParAge: UtilisateurSort[] = [...utilisateursSort].sort((a, b) => a.age - b.age);
console.log("\nUtilisateurs triés par âge:");
utilisateursParAge.forEach(u => console.log(`- ${u.nom} (${u.age} ans)`));

// Tri par ville puis par nom
let utilisateursParVilleEtNom: UtilisateurSort[] = [...utilisateursSort].sort((a, b) => {
  if (a.ville !== b.ville) {
    return a.ville.localeCompare(b.ville);
  }
  return a.nom.localeCompare(b.nom);
});
console.log("\nUtilisateurs triés par ville puis nom:");
utilisateursParVilleEtNom.forEach(u => console.log(`- ${u.nom} (${u.ville})`));

// Fonction utilitaire de tri
function trierPar<T>(tableau: T[], propriete: keyof T, ordre: 'asc' | 'desc' = 'asc'): T[] {
  return [...tableau].sort((a, b) => {
    const valeurA = a[propriete];
    const valeurB = b[propriete];
    
    if (typeof valeurA === 'string' && typeof valeurB === 'string') {
      return ordre === 'asc' 
        ? valeurA.localeCompare(valeurB)
        : valeurB.localeCompare(valeurA);
    }
    
    if (typeof valeurA === 'number' && typeof valeurB === 'number') {
      return ordre === 'asc' ? valeurA - valeurB : valeurB - valeurA;
    }
    
    return 0;
  });
}

// Utilisation de la fonction utilitaire
let utilisateursTriesUtilitaire = trierPar(utilisateursSort, 'age', 'desc');
console.log("\nUtilisateurs triés par âge (décroissant):");
utilisateursTriesUtilitaire.forEach(u => console.log(`- ${u.nom} (${u.age} ans)`)); 