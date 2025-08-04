/**
 * Utilisation de la méthode splice sur les tableaux.
 *
 * @remarks
 * splice modifie le contenu d'un tableau en supprimant ou remplaçant des éléments existants.
 *
 * @example
 * ```typescript
 * tableau.splice(index, deleteCount, ...items);
 * ```
 *
 * @summary
 * Pourquoi : Pour modifier un tableau en supprimant, ajoutant ou remplaçant des éléments.
 * Résout : Permet de manipuler le contenu d'un tableau de manière flexible.
 * Quand l'utiliser : Quand vous devez modifier la structure d'un tableau.
 */

// Tableau initial
let nombres: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// Supprimer des éléments
let nombresCopie1 = [...nombres];
let elementsSupprimes1 = nombresCopie1.splice(2, 3); // Supprime 3 éléments à partir de l'index 2
console.log(`Tableau après suppression: ${nombresCopie1}`);
console.log(`Éléments supprimés: ${elementsSupprimes1}`);

// Ajouter des éléments
let nombresCopie2 = [...nombres];
nombresCopie2.splice(2, 0, 2.5, 2.75); // Ajoute des éléments à l'index 2
console.log(`Tableau après ajout: ${nombresCopie2}`);

// Remplacer des éléments
let nombresCopie3 = [...nombres];
let elementsRemplaces = nombresCopie3.splice(1, 2, 20, 30); // Remplace 2 éléments
console.log(`Tableau après remplacement: ${nombresCopie3}`);
console.log(`Éléments remplacés: ${elementsRemplaces}`);

// Tableau de chaînes
let fruits: string[] = ["pomme", "banane", "orange", "kiwi", "ananas"];

// Supprimer et ajouter
let fruitsCopie = [...fruits];
fruitsCopie.splice(1, 1, "poire", "cerise"); // Remplace "banane" par "poire" et "cerise"
console.log(`Fruits après modification: ${fruitsCopie}`);

// Supprimer à la fin
let fruitsCopie2 = [...fruits];
fruitsCopie2.splice(-1, 1); // Supprime le dernier élément
console.log(`Fruits sans dernier élément: ${fruitsCopie2}`);

// Ajouter au début
let fruitsCopie3 = [...fruits];
fruitsCopie3.splice(0, 0, "raisin"); // Ajoute au début
console.log(`Fruits avec ajout au début: ${fruitsCopie3}`);

// Tableau d'objets
interface Utilisateur {
  id: number;
  nom: string;
  age: number;
}

let utilisateurs: Utilisateur[] = [
  { id: 1, nom: "Jean", age: 25 },
  { id: 2, nom: "Marie", age: 30 },
  { id: 3, nom: "Pierre", age: 35 },
  { id: 4, nom: "Sophie", age: 28 }
];

// Supprimer un utilisateur
let utilisateursCopie = [...utilisateurs];
let utilisateurSupprime = utilisateursCopie.splice(1, 1);
console.log("\nUtilisateurs après suppression:");
utilisateursCopie.forEach(u => console.log(`- ${u.nom} (${u.age} ans)`));
console.log("Utilisateur supprimé:", utilisateurSupprime[0]);

// Ajouter un utilisateur
let utilisateursCopie2 = [...utilisateurs];
utilisateursCopie2.splice(2, 0, { id: 5, nom: "Paul", age: 32 });
console.log("\nUtilisateurs après ajout:");
utilisateursCopie2.forEach(u => console.log(`- ${u.nom} (${u.age} ans)`));

// Remplacer un utilisateur
let utilisateursCopie3 = [...utilisateurs];
let utilisateurRemplace = utilisateursCopie3.splice(0, 1, { id: 1, nom: "Jean-Pierre", age: 26 });
console.log("\nUtilisateurs après remplacement:");
utilisateursCopie3.forEach(u => console.log(`- ${u.nom} (${u.age} ans)`));
console.log("Utilisateur remplacé:", utilisateurRemplace[0]);

// Fonction utilitaire pour supprimer par condition
function supprimerParCondition<T>(tableau: T[], condition: (element: T) => boolean): T[] {
  const elementsSupprimes: T[] = [];
  for (let i = tableau.length - 1; i >= 0; i--) {
    if (condition(tableau[i])) {
      elementsSupprimes.unshift(...tableau.splice(i, 1));
    }
  }
  return elementsSupprimes;
}

// Utilisation de la fonction utilitaire
let nombresCopie4 = [...nombres];
let nombresPairsSupprimes = supprimerParCondition(nombresCopie4, n => n % 2 === 0);
console.log(`\nNombres après suppression des pairs: ${nombresCopie4}`);
console.log(`Nombres pairs supprimés: ${nombresPairsSupprimes}`);

// Fonction utilitaire pour insérer à une position
function insererA<T>(tableau: T[], index: number, ...elements: T[]): void {
  tableau.splice(index, 0, ...elements);
}

// Utilisation de la fonction d'insertion
let nombresCopie5 = [...nombres];
insererA(nombresCopie5, 3, 3.5, 3.75);
console.log(`\nNombres après insertion: ${nombresCopie5}`);

// Fonction utilitaire pour remplacer par condition
function remplacerParCondition<T>(
  tableau: T[], 
  condition: (element: T) => boolean, 
  remplacement: T
): T[] {
  const elementsRemplaces: T[] = [];
  for (let i = 0; i < tableau.length; i++) {
    if (condition(tableau[i])) {
      elementsRemplaces.push(tableau[i]);
      tableau.splice(i, 1, remplacement);
    }
  }
  return elementsRemplaces;
}

// Utilisation de la fonction de remplacement
let nombresCopie6 = [...nombres];
let nombresRemplaces = remplacerParCondition(nombresCopie6, n => n === 5, 50);
console.log(`\nNombres après remplacement: ${nombresCopie6}`);
console.log(`Nombres remplacés: ${nombresRemplaces}`); 