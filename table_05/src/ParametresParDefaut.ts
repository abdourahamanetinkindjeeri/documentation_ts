/**
 * Utilisation des paramètres par défaut en TypeScript.
 *
 * @remarks
 * Les paramètres par défaut permettent de définir des valeurs par défaut pour les paramètres de fonction.
 *
 * @example
 * ```typescript
 * function saluer(nom: string = "Monde"): string {
 *   return `Bonjour ${nom}`;
 * }
 * ```
 *
 * @summary
 * Pourquoi : Pour rendre les fonctions plus flexibles avec des valeurs par défaut.
 * Résout : Évite de passer des paramètres optionnels et améliore la lisibilité.
 * Quand l'utiliser : Quand certains paramètres ont des valeurs communes.
 */

// Fonction avec paramètre par défaut simple
function saluer(nom: string = "Monde"): string {
  return `Bonjour ${nom}`;
}

// Fonction avec plusieurs paramètres par défaut
function creerUtilisateur(
  nom: string = "Utilisateur",
  age: number = 18,
  email: string = "user@example.com"
): object {
  return {
    nom,
    age,
    email,
    dateCreation: new Date()
  };
}

// Fonction avec paramètres par défaut et types complexes
function configurerAPI(
  url: string = "https://api.example.com",
  timeout: number = 5000,
  headers: Record<string, string> = { "Content-Type": "application/json" }
): object {
  return {
    url,
    timeout,
    headers,
    configuré: true
  };
}

// Fonction avec paramètres par défaut utilisant d'autres paramètres
function calculerPrix(
  prixBase: number,
  taxe: number = 0.2,
  remise: number = 0
): number {
  const prixAvecTaxe = prixBase * (1 + taxe);
  return prixAvecTaxe * (1 - remise);
}

// Fonction avec paramètres par défaut et types union
function formaterMessage(
  message: string,
  type: "info" | "warning" | "error" = "info",
  prefix: string = "[INFO]"
): string {
  const prefixes = {
    info: "[INFO]",
    warning: "[WARN]",
    error: "[ERROR]"
  };
  
  return `${prefixes[type]} ${message}`;
}

// Fonction avec paramètres par défaut et objets
function creerProfil(
  nom: string,
  options: {
    age?: number;
    ville?: string;
    actif?: boolean;
  } = {}
): object {
  const { age = 25, ville = "Paris", actif = true } = options;
  
  return {
    nom,
    age,
    ville,
    actif,
    dateCreation: new Date()
  };
}

// Utilisation des fonctions
console.log(saluer()); // "Bonjour Monde"
console.log(saluer("Jean")); // "Bonjour Jean"

console.log("\nUtilisateur par défaut:");
console.log(creerUtilisateur());

console.log("\nUtilisateur personnalisé:");
console.log(creerUtilisateur("Marie", 30, "marie@example.com"));

console.log("\nConfiguration API par défaut:");
console.log(configurerAPI());

console.log("\nConfiguration API personnalisée:");
console.log(configurerAPI("https://api.monapp.com", 10000, { "Authorization": "Bearer token" }));

console.log(`\nPrix calculé: ${calculerPrix(100)}`); // 120
console.log(`Prix avec remise: ${calculerPrix(100, 0.2, 0.1)}`); // 108

console.log(`\nMessage: ${formaterMessage("Test")}`);
console.log(`Message d'erreur: ${formaterMessage("Erreur critique", "error")}`);

console.log("\nProfil par défaut:");
console.log(creerProfil("Pierre"));

console.log("\nProfil personnalisé:");
console.log(creerProfil("Sophie", { age: 28, ville: "Lyon", actif: false })); 