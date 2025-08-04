/**
 * Utilisation des types de retour de fonction en TypeScript.
 *
 * @remarks
 * Les types de retour permettent de spécifier le type de valeur qu'une fonction retourne.
 *
 * @example
 * ```typescript
 * function additionner(a: number, b: number): number {
 *   return a + b;
 * }
 * ```
 *
 * @summary
 * Pourquoi : Pour spécifier explicitement le type de retour d'une fonction.
 * Résout : Améliore la lisibilité et la sécurité des types.
 * Quand l'utiliser : Pour toutes les fonctions où le type de retour est important.
 */

// Fonction avec type de retour simple
function additionner(a: number, b: number): number {
  return a + b;
}

// Fonction avec type de retour string
function formaterNom(prenom: string, nom: string): string {
  return `${prenom} ${nom}`;
}

// Fonction avec type de retour boolean
function estMajeur(age: number): boolean {
  return age >= 18;
}

// Fonction avec type de retour array
function creerTableau(...elements: number[]): number[] {
  return elements;
}

// Fonction avec type de retour object
function creerUtilisateur(nom: string, age: number): { nom: string; age: number } {
  return { nom, age };
}

// Fonction avec type de retour union
function obtenirValeur(condition: boolean): string | number {
  return condition ? "texte" : 42;
}

// Fonction avec type de retour générique
function identite<T>(arg: T): T {
  return arg;
}

// Fonction avec type de retour void
function afficherMessage(message: string): void {
  console.log(message);
}

// Fonction avec type de retour never
function erreurFatale(message: string): never {
  throw new Error(message);
}

// Fonction avec type de retour async (Promise)
async function recupererDonnees(): Promise<string> {
  return "Données récupérées";
}

// Fonction avec type de retour complexe
function traiterDonnees<T>(donnees: T[]): {
  total: number;
  moyenne: number;
  elements: T[];
} {
  const total = donnees.length;
  const moyenne = total > 0 ? total / donnees.length : 0;
  return { total, moyenne, elements: donnees };
}

// Interface avec type de retour de fonction
interface Calculatrice {
  additionner(a: number, b: number): number;
  multiplier(a: number, b: number): number;
  diviser(a: number, b: number): number | never;
}

// Implémentation de l'interface
class CalculatriceImpl implements Calculatrice {
  additionner(a: number, b: number): number {
    return a + b;
  }

  multiplier(a: number, b: number): number {
    return a * b;
  }

  diviser(a: number, b: number): number | never {
    if (b === 0) {
      return erreurFatale("Division par zéro");
    }
    return a / b;
  }
}

// Fonction avec type de retour conditionnel
function traiterType<T>(valeur: T): T extends string ? string : number {
  if (typeof valeur === "string") {
    return valeur.toUpperCase() as any;
  }
  return (valeur as number) * 2 as any;
}

// Utilisation des fonctions avec types de retour
console.log("=== TYPES DE RETOUR DE FONCTION ===");

console.log(`Addition: ${additionner(5, 3)}`);
console.log(`Nom formaté: ${formaterNom("Jean", "Dupont")}`);
console.log(`Est majeur: ${estMajeur(20)}`);
console.log(`Tableau: ${creerTableau(1, 2, 3, 4, 5)}`);

const utilisateur = creerUtilisateur("Marie", 25);
console.log("Utilisateur:", utilisateur);

console.log(`Valeur conditionnelle (true): ${obtenirValeur(true)}`);
console.log(`Valeur conditionnelle (false): ${obtenirValeur(false)}`);

console.log(`Identité string: ${identite("hello")}`);
console.log(`Identité number: ${identite(42)}`);

afficherMessage("Message affiché");

try {
  console.log("Test de division normale:", new CalculatriceImpl().diviser(10, 2));
  console.log("Test de division par zéro:");
  new CalculatriceImpl().diviser(10, 0);
} catch (error) {
  console.log("Erreur attrapée:", error.message);
}

console.log("\nTraitement de données:");
const resultat = traiterDonnees([1, 2, 3, 4, 5]);
console.log("Résultat:", resultat);

// Test de fonction async
recupererDonnees().then(donnees => {
  console.log(`Données async: ${donnees}`);
});

console.log("\nTest de fonction conditionnelle:");
console.log(`Traitement string: ${traiterType("hello")}`);
console.log(`Traitement number: ${traiterType(10)}`); 