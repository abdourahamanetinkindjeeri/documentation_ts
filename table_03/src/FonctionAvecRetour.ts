/**
 * Retourne le carré d’un nombre.
 * 
 * @param n - Le nombre à élever au carré.
 * @returns Le carré du nombre.
 */
function carre(n: number): number {
  return n * n;
}

/**
 * Retourne le mot inversé.
 *
 * @param mot - Une chaîne de caractères.
 * @returns Le mot inversé.
 */
function inverserMot(mot: string): string {
  return mot.split('').reverse().join('');
}

/**
 * Vérifie si un tableau est vide.
 * 
 * @param tab - Le tableau à tester.
 * @returns true si vide, false sinon.
 */
function estVide<T>(tab: T[]): boolean {
  return tab.length === 0;
}

/**
 * Concatène plusieurs chaînes.
 * 
 * @param parties - Liste de chaînes.
 * @returns Une seule chaîne concaténée.
 */
function concatener(...parties: string[]): string {
  return parties.join('');
}

/**
 * Retourne la date actuelle ou un timestamp.
 * 
 * @param asTimestamp - Si vrai, retourne un timestamp numérique.
 * @returns Une date ou un timestamp.
 */
function dateActuelle(asTimestamp: boolean): Date | number {
  return asTimestamp ? Date.now() : new Date();
}

/**
 * Effectue une recherche dans un tableau d'objets.
 *
 * @param utilisateurs - La liste des utilisateurs.
 * @param nom - Le nom à chercher.
 * @returns L'utilisateur trouvé ou null.
 */
function rechercherUtilisateur(utilisateurs: { nom: string; age: number }[], nom: string): { nom: string; age: number } | null {
  return utilisateurs.find(u => u.nom === nom) ?? null;
}

/**
 * Génère une fonction qui retourne une constante.
 *
 * @param valeur - Valeur à renvoyer.
 * @returns Une fonction qui retourne la valeur.
 */
function constFn<T>(valeur: T): () => T {
  return () => valeur;
}

/**
 * Simule une opération asynchrone avec un type générique.
 * 
 * @param valeur - Valeur à retourner après un délai.
 * @returns Une promesse contenant la valeur.
 */
function attendre<T>(valeur: T): Promise<T> {
  return new Promise(resolve => setTimeout(() => resolve(valeur), 200));
}

/**
 * Retourne le type d’un paramètre sous forme de chaîne.
 * 
 * @param valeur - La valeur à analyser.
 * @returns Le type en string.
 */
function typeDe(valeur: any): string {
  return typeof valeur;
}

/**
 * Compte le nombre d’occurrences d’un élément dans un tableau.
 * 
 * @param tableau - Le tableau à parcourir.
 * @param element - L’élément à compter.
 * @returns Le nombre d’occurrences.
 */
function compterOccurrences<T>(tableau: T[], element: T): number {
  return tableau.filter(e => e === element).length;
}

console.log("Carré de 6:", carre(6)); // 36
console.log("Mot inversé:", inverserMot("TypeScript")); // tpircSpeyT
console.log("Est vide:", estVide([])); // true
console.log("Concat:", concatener("Bonjour", " ", "le", " ", "monde")); // Bonjour le monde
console.log("Date actuelle:", dateActuelle(false)); // Date
console.log("Timestamp actuel:", dateActuelle(true)); // 1690xxxxxxx
console.log("Recherche utilisateur:", rechercherUtilisateur([{ nom: "Jean", age: 25 }], "Jean"));
console.log("Constante retournée:", constFn(42)()); // 42

attendre("Chargé !").then(console.log); // Chargé !
console.log("Type de 42:", typeDe(42)); // number
console.log("Occurrences:", compterOccurrences(["a", "b", "a"], "a")); // 2
