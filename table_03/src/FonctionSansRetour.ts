/**
 * Utilisation des fonctions sans retour (void/undefined) en TypeScript.
 *
 * @remarks
 * Les fonctions sans retour utilisent void ou undefined pour indiquer qu'elles ne retournent rien.
 *
 * @example
 * ```typescript
 * function afficher(message: string): void {
 *   console.log(message);
 * }
 * ```
 *
 * @summary
 * Pourquoi : Pour indiquer qu'une fonction ne retourne pas de valeur.
 * Résout : Clarifie l'intention de la fonction et améliore la lisibilité.
 * Quand l'utiliser : Pour les fonctions qui effectuent des actions sans retourner de valeur.
 */

// Fonction avec type de retour void
function afficherMessage(message: string): void {
  console.log(message);
}

// Fonction avec type de retour undefined
function initialiser(): undefined {
  console.log("Initialisation terminée");
  return undefined;
}

// Fonction void qui ne retourne rien explicitement
function saluer(nom: string): void {
  console.log(`Bonjour ${nom} !`);
}

// Fonction void avec return sans valeur
function traiterDonnees(donnees: string[]): void {
  if (donnees.length === 0) {
    return; // Return sans valeur
  }
  
  donnees.forEach(item => {
    console.log(`Traitement: ${item}`);
  });
}

// Fonction void avec return undefined
function verifierCondition(condition: boolean): void {
  if (condition) {
    console.log("Condition vraie");
    return undefined;
  }
  console.log("Condition fausse");
}

// Méthode de classe avec void
class Utilisateur {
  private nom: string;
  private age: number;

  constructor(nom: string, age: number) {
    this.nom = nom;
    this.age = age;
  }

  afficherInfo(): void {
    console.log(`Nom: ${this.nom}, Âge: ${this.age}`);
  }

  mettreAJourAge(nouvelAge: number): void {
    this.age = nouvelAge;
    console.log(`Âge mis à jour: ${this.age}`);
  }
}

// Interface avec méthodes void
interface Logger {
  log(message: string): void;
  error(message: string): void;
  warn(message: string): void;
}

// Implémentation de l'interface
class ConsoleLogger implements Logger {
  log(message: string): void {
    console.log(`[LOG] ${message}`);
  }

  error(message: string): void {
    console.error(`[ERROR] ${message}`);
  }

  warn(message: string): void {
    console.warn(`[WARN] ${message}`);
  }
}

// Fonction void avec paramètres de fonction
function executerCallback(callback: () => void): void {
  console.log("Exécution du callback...");
  callback();
}

// Fonction void avec async
async function sauvegarderDonnees(donnees: any[]): Promise<void> {
  console.log("Sauvegarde en cours...");
  // Simulation d'une opération asynchrone
  await new Promise(resolve => setTimeout(resolve, 1000));
  console.log("Sauvegarde terminée");
}

// Fonction void avec génériques
function traiterElements<T>(elements: T[], processeur: (element: T) => void): void {
  elements.forEach(element => {
    processeur(element);
  });
}

// Fonction void avec union de types
function afficherValeur(valeur: string | number | boolean): void {
  console.log(`Valeur: ${valeur} (type: ${typeof valeur})`);
}

// Utilisation des fonctions sans retour
console.log("=== FONCTIONS SANS RETOUR ===");

afficherMessage("Message affiché avec void");
initialiser();

console.log("\n=== FONCTIONS VOID SIMPLES ===");
saluer("Jean");
traiterDonnees(["item1", "item2", "item3"]);
verifierCondition(true);
verifierCondition(false);

console.log("\n=== MÉTHODES DE CLASSE VOID ===");
const utilisateur = new Utilisateur("Marie", 25);
utilisateur.afficherInfo();
utilisateur.mettreAJourAge(26);

console.log("\n=== INTERFACE AVEC MÉTHODES VOID ===");
const logger = new ConsoleLogger();
logger.log("Message d'information");
logger.warn("Message d'avertissement");
logger.error("Message d'erreur");

console.log("\n=== CALLBACK VOID ===");
executerCallback(() => {
  console.log("Callback exécuté !");
});

console.log("\n=== FONCTION VOID AVEC GÉNÉRIQUES ===");
const nombres = [1, 2, 3, 4, 5];
traiterElements(nombres, (nombre) => {
  console.log(`Nombre traité: ${nombre * 2}`);
});

console.log("\n=== FONCTION VOID AVEC UNION DE TYPES ===");
afficherValeur("hello");
afficherValeur(42);
afficherValeur(true);

console.log("\n=== FONCTION ASYNC VOID ===");
sauvegarderDonnees([1, 2, 3]).then(() => {
  console.log("Sauvegarde terminée avec succès");
}); 